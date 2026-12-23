#!/bin/bash
set -e

# 1. Vygenerovanie unikátneho machine-id a D-Bus ID
systemd-machine-id-setup

# 2. Vygenerovanie unikátnych SSH host kľúčov, ak chýbajú
if ! ls /etc/ssh/ssh_host_*_key >/dev/null 2>&1; then
    ssh-keygen -A
    systemctl restart ssh || true
fi

# 3. Vygenerovanie nového self-signed TLS certifikátu pre Cockpit
rm -f /etc/cockpit/ws-certs.d/0-self-signed.*
systemctl restart cockpit.socket || true

# 4. Deaktivácia jednorazovej služby po dokončení
systemctl disable gateway-firstboot.service
rm -f /etc/systemd/system/gateway-firstboot.service
