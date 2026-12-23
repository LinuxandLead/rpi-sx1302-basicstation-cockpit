#!/bin/bash
RST_PIN=25
if command -v pinctrl >/dev/null 2>&1; then
    pinctrl set $RST_PIN op dh
    sleep 0.1
    pinctrl set $RST_PIN op dl
    sleep 0.1
else
    gpioset gpiochip0 $RST_PIN=1
    sleep 0.1
    gpioset gpiochip0 $RST_PIN=0
    sleep 0.1
fi
