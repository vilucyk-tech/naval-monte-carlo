// Контролер кондиціонера на Raspberry Pi Pico (arduino:mbed_rp2040).
// Уся логіка в ac_core.h; тут лише прив'язка до заліза.
#include "ac_core.h"

// ---- Прив'язка до заліза (Raspberry Pi Pico) ----
constexpr uint8_t PIN_NTC   = A0;           // GP26, дільник: R_SERIES до 3.3 В, NTC до GND
constexpr uint8_t PIN_COMP  = 2;            // реле компресора
constexpr uint8_t PIN_VALVE = 3;            // 4-ходовий клапан: HIGH = обігрів
constexpr uint8_t PIN_FAN   = 4;            // ШІМ вентилятора
constexpr uint8_t PIN_MODE  = 5;            // перемикач режиму: LOW = обігрів
constexpr uint8_t PIN_FAULT = LED_BUILTIN;

constexpr float TARGET_COOL_C = 22.0f;
constexpr float TARGET_HEAT_C = 24.0f;
constexpr uint32_t STEP_PERIOD_MS = 1000;

AcController controller(false);

uint16_t readAdcAveraged() {
    uint32_t sum = 0;
    for (uint8_t i = 0; i < 8; ++i) sum += analogRead(PIN_NTC);
    return static_cast<uint16_t>(sum / 8);
}

void setup() {
    Serial.begin(115200);
    analogReadResolution(12);
    pinMode(PIN_COMP, OUTPUT);
    pinMode(PIN_VALVE, OUTPUT);
    pinMode(PIN_FAN, OUTPUT);
    pinMode(PIN_FAULT, OUTPUT);
    pinMode(PIN_MODE, INPUT_PULLUP);
    digitalWrite(PIN_COMP, LOW);
    Serial.println("AC controller start");
}

void loop() {
    static uint32_t lastStepMs = 0;
    uint32_t now = millis();
    if (now - lastStepMs < STEP_PERIOD_MS) return;
    lastStepMs = now;

    bool reqHeat = (digitalRead(PIN_MODE) == LOW);
    float target = reqHeat ? TARGET_HEAT_C : TARGET_COOL_C;
    ControllerOutput out = controller.step(now, readAdcAveraged(), target, reqHeat);

    digitalWrite(PIN_COMP,  out.compRunning ? HIGH : LOW);
    digitalWrite(PIN_VALVE, out.valveHeat ? HIGH : LOW);
    digitalWrite(PIN_FAULT, out.faultLed ? HIGH : LOW);
    analogWrite(PIN_FAN, static_cast<int>(out.fanPct) * 255 / 100);

    Serial.print(stateName(out.state));
    Serial.print(" temp=");
    if (isnan(out.measuredC)) Serial.print("ERR"); else Serial.print(out.measuredC, 1);
    Serial.print(" comp=");  Serial.print(out.compRunning ? "ON" : "OFF");
    Serial.print(" valve="); Serial.print(out.valveHeat ? "HEAT" : "COOL");
    Serial.print(" fan=");   Serial.println(out.fanPct);
}
