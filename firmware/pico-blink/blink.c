// Blink the on-board LED (GP25) and report each state change over UART.
// The serial messages let the Wokwi scenario sync to the pin state
// without relying on absolute timing.
#include <stdio.h>
#include "pico/stdlib.h"

#define LED_PIN PICO_DEFAULT_LED_PIN
#define HALF_PERIOD_MS 250

int main(void) {
    stdio_init_all();
    gpio_init(LED_PIN);
    gpio_set_dir(LED_PIN, GPIO_OUT);

    printf("Blink start\n");
    while (true) {
        gpio_put(LED_PIN, 1);
        printf("LED on\n");
        sleep_ms(HALF_PERIOD_MS);

        gpio_put(LED_PIN, 0);
        printf("LED off\n");
        sleep_ms(HALF_PERIOD_MS);
    }
}
