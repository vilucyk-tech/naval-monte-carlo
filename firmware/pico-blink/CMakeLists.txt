cmake_minimum_required(VERSION 3.13...3.27)

# Must come before project(): locates the SDK through PICO_SDK_PATH.
include(pico_sdk_import.cmake)

project(blink C CXX ASM)
set(CMAKE_C_STANDARD 11)
set(CMAKE_CXX_STANDARD 17)

pico_sdk_init()

add_executable(blink blink.c)
target_link_libraries(blink pico_stdlib)

# stdio over UART0 (GP0/GP1): the Wokwi serial monitor and the test scenario read it.
pico_enable_stdio_uart(blink 1)
pico_enable_stdio_usb(blink 0)

# Produces .uf2 / .bin / .hex / .dis / .map alongside blink.elf.
pico_add_extra_outputs(blink)
