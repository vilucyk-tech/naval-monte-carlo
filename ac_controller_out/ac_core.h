// Ядро контролера кондиціонера: NTC + 12-бітний АЦП + автомат станів.
// Не залежить від заліза: компілюється і на хості (для тестів), і в скетчі.
#pragma once
#include <stdint.h>
#include <math.h>

// ---- Константи NTC та терморегуляції ----
constexpr float R_SERIES    = 10000.0f;
constexpr float R_NOMINAL   = 10000.0f;
constexpr float T_NOMINAL_K = 298.15f;
constexpr float B_COEFF     = 3950.0f;

constexpr uint16_t ADC_MAX_VAL = 4095;
constexpr uint16_t ADC_MIN_OK  = 25;
constexpr uint16_t ADC_MAX_OK  = 4070;

constexpr float    HYSTERESIS       = 0.5f;
constexpr uint32_t MIN_OFF_MS       = 4000;  // пауза між зупинкою і пуском компресора
constexpr uint32_t MIN_ON_MS        = 3000;  // мінімальний час роботи компресора
constexpr uint32_t VALVE_SETTLE_MS  = 1000;  // час на встановлення 4-ходового клапана
constexpr uint8_t  FAULT_DEBOUNCE   = 3;     // скільки поспіль поганих відліків = аварія

inline bool decodeNtcTempC(uint16_t raw, float &outTempC) {
    if (raw < ADC_MIN_OK || raw > ADC_MAX_OK) return false;
    float ratio = static_cast<float>(raw) / static_cast<float>(ADC_MAX_VAL);
    float rNtc  = R_SERIES * (ratio / (1.0f - ratio));
    float invT  = (1.0f / T_NOMINAL_K) + (1.0f / B_COEFF) * logf(rNtc / R_NOMINAL);
    outTempC = (1.0f / invT) - 273.15f;
    return true;
}

enum class State : uint8_t {
    Idle, Cooling, Heating, LockoutWait, MinRunHold, ModeSwitchWait, FaultSensor
};

inline const char *stateName(State s) {
    switch (s) {
        case State::Idle:           return "IDLE";
        case State::Cooling:        return "COOLING";
        case State::Heating:        return "HEATING";
        case State::LockoutWait:    return "LOCKOUT_WAIT";
        case State::MinRunHold:     return "MIN_RUN_HOLD";
        case State::ModeSwitchWait: return "MODE_SWITCH_WAIT";
        case State::FaultSensor:    return "FAULT_SENSOR";
    }
    return "?";
}

struct ControllerOutput {
    bool    compRunning = false;
    bool    valveHeat   = false;
    bool    faultLed    = false;
    uint8_t fanPct      = 0;
    float   measuredC   = 0.0f;
    State   state       = State::Idle;
};

class AcController {
public:
    explicit AcController(bool initialHeatMode) : activeHeatMode_(initialHeatMode) {}

    ControllerOutput step(uint32_t nowMs, uint16_t adcRaw, float targetC, bool requestedHeat) {
        ControllerOutput out;

        if (lockoutActive_ && (nowMs - lastCompOffMs_ >= MIN_OFF_MS)) lockoutActive_ = false;

        // Датчик: поодинокий поганий відлік ігноруємо (беремо останній добрий),
        // аварія лише після FAULT_DEBOUNCE поспіль.
        float tempC = 0.0f;
        if (decodeNtcTempC(adcRaw, tempC)) {
            badSamples_ = 0;
            lastGoodC_  = tempC;
            hasGood_    = true;
        } else {
            if (badSamples_ < 255) badSamples_++;
            tempC = lastGoodC_;
        }
        if (!hasGood_ || badSamples_ >= FAULT_DEBOUNCE) {
            stopCompressor(nowMs);          // компресор вимикаємо одразу
            out.compRunning = false;
            out.valveHeat   = activeHeatMode_;  // клапан НЕ чіпаємо: тиск ще не вирівнявся
            out.faultLed    = true;
            out.fanPct      = 0;
            out.measuredC   = NAN;
            out.state       = State::FaultSensor;
            return out;
        }

        // Перемикання клапана: спершу зупинка (з дотриманням MIN_ON_MS), потім пауза,
        // потім клапан.
        bool modeSwitchPending = (requestedHeat != activeHeatMode_);
        if (modeSwitchPending) {
            if (compRunning_) {
                if (nowMs - lastCompOnMs_ >= MIN_ON_MS) stopCompressor(nowMs);
            } else if (!lockoutActive_) {
                activeHeatMode_   = requestedHeat;
                valveChangedMs_   = nowMs;
                modeSwitchPending = false;
            }
        }

        bool  needComp = false;
        float deltaT   = 0.0f;
        if (!activeHeatMode_) {
            needComp = !compRunning_ ? (tempC >= targetC + HYSTERESIS) : (tempC > targetC - HYSTERESIS);
            deltaT   = fmaxf(0.0f, tempC - targetC);
        } else {
            needComp = !compRunning_ ? (tempC <= targetC - HYSTERESIS) : (tempC < targetC + HYSTERESIS);
            deltaT   = fmaxf(0.0f, targetC - tempC);
        }

        State st = State::Idle;
        if (modeSwitchPending) {
            st = State::ModeSwitchWait;
        } else if (needComp && !compRunning_) {
            if (!lockoutActive_ && (nowMs - valveChangedMs_ >= VALVE_SETTLE_MS)) {
                compRunning_  = true;
                lastCompOnMs_ = nowMs;
                st = activeHeatMode_ ? State::Heating : State::Cooling;
            } else {
                st = State::LockoutWait;
            }
        } else if (!needComp && compRunning_) {
            if (nowMs - lastCompOnMs_ >= MIN_ON_MS) {
                stopCompressor(nowMs);
                st = State::Idle;
            } else {
                st = State::MinRunHold;
            }
        } else if (compRunning_) {
            st = activeHeatMode_ ? State::Heating : State::Cooling;
        }

        uint8_t fanPct = 25;
        if (compRunning_) {
            float factor = fminf(deltaT / 4.0f, 1.0f);
            fanPct = static_cast<uint8_t>(40.0f + factor * 60.0f);
        }

        out.compRunning = compRunning_;
        out.valveHeat   = activeHeatMode_;
        out.faultLed    = false;
        out.fanPct      = fanPct;
        out.measuredC   = tempC;
        out.state       = st;
        return out;
    }

private:
    void stopCompressor(uint32_t nowMs) {
        if (compRunning_) {
            compRunning_   = false;
            lastCompOffMs_ = nowMs;
            lockoutActive_ = true;
        }
    }

    bool     compRunning_    = false;
    bool     lockoutActive_  = true;   // захист від пуску одразу після подачі живлення
    bool     activeHeatMode_ = false;
    bool     hasGood_        = false;
    uint8_t  badSamples_     = 0;
    float    lastGoodC_      = 0.0f;
    uint32_t lastCompOffMs_  = 0;
    uint32_t lastCompOnMs_   = 0;
    uint32_t valveChangedMs_ = 0;
};

