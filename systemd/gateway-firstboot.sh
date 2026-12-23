#!/bin/bash
set -e

if ! ls /etc/ssh/ssh_host_*_key >/dev/null 2>&1; then
    ssh-keygen -A
fi

rm -f /etc/cockpit/ws-certs.d/0-self-signed.*
rm -f /etc/systemd/system/multi-user.target.wants/gateway-firstboot.service
rm -f /etc/systemd/system/gateway-firstboot.service
