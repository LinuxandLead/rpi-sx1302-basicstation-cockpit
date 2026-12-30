![RPi SX1302 / SX1303 LoRa Basics Station & Cockpit Web UI](banner.jpg)

🇬🇧 **English** | 🇸🇰 [Slovensky](README.sk.md)

# Raspberry Pi SX1302 / SX1303 — LoRa Basics Station Image & Cockpit Web UI

Ready-to-use 64-bit Raspberry Pi OS Lite image (`rpi-sx1302-basicstation-cockpit-v1.2.1.img.xz`) with pre-compiled **Semtech LoRa Basics Station (v2.0.6)** and a custom bilingual (**SK / EN**) **Cockpit Web UI plugin** for managing **RAK7248 / RAK Hotspot V2** and other SX1302/SX1303 gateways.

---

## Key Features
* **Plug & Play Image:** No manual compilation or CLI configuration required. Flash the `.img.xz` file to a microSD card, boot, and configure everything in your web browser.
* **Hardware-Patched Semtech HAL (`libloragw`):** Includes a custom patch for concentrator boards without an onboard I2C temperature sensor (STTS751), preventing `no temperature sensor found` and `lgw_receive` errors by falling back to a default `25.0 °C`.
* **Local `DevAddr` Whitelist Engine (Patched `lora.c`):** Supports filtering incoming LoRaWAN packets directly on the gateway via `/opt/basicstation/whitelist.conf` (accepting both `START-END` HEX ranges and single 8-character device addresses) with instant hot-reload and zero service downtime.
* **Custom Cockpit Web UI (`:9090`):**
  * **Bilingual Interface (`SK` / `EN`):** Switch between Slovak and English in the top-right corner of the plugin.
  * **Frequency Band Presets:** One-click configuration templates for **EU868**, **US915**, **AU915**, and **AS923** (`station.conf`).
  * **One-Click SX1302 EUI Reader:** Reads the silicon EUI directly from the concentrator chip and updates `routerid` in `station.conf`.
  * **GPIO Pin Configuration:** Easily set Reset GPIO (default `25` for RAK7248/RAK2287) and optional Enable/Power GPIO (e.g., `18`).
  * **LNS Server & TLS / mTLS Manager:** Configure `tc.uri` and manage `tc.trust`, `tc.crt`, and `tc.key` directly in the browser (including file uploaders and a one-click button to load the system **Let's Encrypt Root CA**).
  * **LoRa Whitelist Tab:** Dedicated menu tab to enable/disable local gateway filtering and manage allowed `DevAddr` ranges or individual commercial sensors without restarting `basicstation.service`.
  * **System Management:** Change hostname, restart `basicstation.service`, and view live `journalctl` logs directly in the browser.

---

## Release History
* **`v1.2.1`:** Added `gateway-firstboot.service` to generate unique `/etc/machine-id`, SSH host keys, and Cockpit TLS certificates on first boot; locked `root` login by default.
* **`v1.2.0`:** Added custom C-level local `DevAddr` whitelist filtering (`/opt/basicstation/whitelist.conf`) with instant hot-reload (no service restart required) and a dedicated **LoRa Whitelist** tab in Cockpit.
* **`v1.1.0`:** Added full **TLS / mTLS certificate & Auth Token management** (`tc.trust`, `tc.crt`, `tc.key`), file uploaders, and a one-click **Let's Encrypt Root CA** button in the Web UI.
* **`v1.0.0`:** Initial release with 64-bit Raspberry Pi OS Lite, patched Semtech `sx1302_hal` (`25.0 °C` sensor fallback), and bilingual (**SK / EN**) Cockpit configuration plugin.

---

## Screenshots

### Cockpit Management Interface
![Cockpit LoRa Basic Station Web UI](images/cockpit-ui-main.png)

### TLS / mTLS Certificate & Auth Token Manager
![Cockpit TLS Certificate Manager](images/cockpit-ui-tls.png)

### Local DevAddr Whitelist Manager
![Cockpit LoRa Whitelist Manager](images/cockpit-ui-whitelist.png)

---

## Hardware Compatibility

> **Note:** This image has been physically tested and verified **only on RAK7248 / RAK Hotspot V2** (Raspberry Pi 4 + RAK2287 SPI). However, because the Cockpit plugin allows configuring custom Reset and Enable GPIO pins, it should work on any Raspberry Pi 4 / CM4 gateway using an SPI-connected **Semtech SX1302 or SX1303** concentrator.
>
> *Tested this image on another SX1302/SX1303 gateway? Please open an **Issue** on GitHub to share your working GPIO pinout so we can update this table!*

| Hardware / Miner | Concentrator | Reset GPIO | Enable / Power GPIO | Status |
| :--- | :--- | :---: | :---: | :--- |
| **RAK7248 / RAK Hotspot V2** | RAK2287 (SX1302 SPI) | `25` | *(empty)* | **Tested & Verified** |
| **MNTD. Goldspot / Blackspot** | RAK2287 (SX1302 SPI) | `25` | *(empty)* | Untested (identical HW) |
| **RPi 4 + RAK2287 Pi HAT** | RAK2287 (SX1302 SPI) | `25` | *(empty)* | Untested (identical HW) |
| **SenseCAP M1** | WM1302 (SX1302 SPI) | `17` | `18` | Untested (adjust GPIO in UI) |
| **RPi 4 + Seeed WM1302 HAT** | WM1302 (SX1302 SPI) | `17` | `18` | Untested (adjust GPIO in UI) |
| **RPi 4 + Dragino PG1302** | PG1302 (SX1302 SPI) | `17` | `27` or `18` | Untested (adjust GPIO in UI) |
| **COTX-X3** | SX1302 SPI | `23` or `17` | *(empty)* | Untested (adjust GPIO in UI) |
| **Pisces P100 / Controllino** | SX1302 SPI | `17` | *(empty)* | Untested (adjust GPIO in UI) |
| **Nebra Indoor / Outdoor Gen1 (RPi)** | SX1302 SPI | `17` or `25` | *(empty)* | Untested (RPi CM3+/CM4 only) |

### Unsupported Hardware
* **Legacy SX1301 gateways** (e.g., RAK7246, RAK2245, Helium Hotspot V1) — requires `lgw1301` instead of `corecell`.
* **USB concentrators** (e.g., RAK2287 USB) — default configuration uses SPI (`/dev/spidev0.0`).
* **Non-Raspberry Pi miners** (e.g., Bobcat Miner 300, Linxdot, Browan MerryIoT, Nebra Rock Pi edition).

---

## Flashing the Image (Supported Tools)
Download the latest `rpi-sx1302-basicstation-cockpit-v1.2.1.img.xz` file from the **Releases** section and write it to a microSD card (minimum 8 GB) using any of the following tools (no manual decompression needed):

* **Raspberry Pi Imager** *(Windows / macOS / Linux)*:
  1. Choose **Operating System -> Use custom** and select the downloaded `.img.xz` file.
  2. Select your microSD card and click **Next**.
  3. **Important:** When asked *"Would you like to apply OS customisation settings?"*, select **NO** (so you do not overwrite the pre-configured user accounts and Cockpit setup).
* **BalenaEtcher** *(Windows / macOS / Linux)*:
  1. Click **Flash from file** and select the `.img.xz` file.
  2. Select your microSD card and click **Flash!**.
  *(Note: On newer Linux desktops, older BalenaEtcher AppImages may fail with a writer permissions error — if this happens, use Raspberry Pi Imager or `xzcat` + `dd` instead.)*
* **Rufus** *(Windows)*:
  1. Select your microSD card under **Device**.
  2. Click **SELECT** and choose the `.img.xz` file.
  3. Rufus will automatically switch to **DD Image mode** (partition scheme and file system options will be greyed out — this is expected and correct for raw disk images).
  4. Click **START** and confirm the warning prompt.

---

## Quick Start Guide
1. **Attach the LoRa antenna** before powering on the gateway!
2. Insert the flashed microSD card into your gateway, connect Ethernet, and power it up *(on first boot, the root filesystem automatically expands to fill the entire microSD card)*.
3. Find the gateway IP address in your router's DHCP leases and open port `9090` in your browser (accept the self-signed TLS certificate warning).
4. Log in as `user` (password `user`), click **Turn on administrative access** at the top of the page, and confirm with password `user`.
5. Open **LoRa Basic Station** from the left menu (switch to **EN** in the top-right corner if preferred):
   * Set a unique **Hostname** (e.g., `RAK7248-1`).
   * Verify **Reset GPIO pin** is set to `25` (or adjust according to the hardware table above).
   * Select your regional **Frequency Band Preset** (**EU868**, **US915**, **AU915**, or **AS923**).
   * Click **Read SX1302 Chip EUI & Insert into Config** to automatically populate your `routerid`.
   * Enter your **LNS Server URI** (for encrypted connections, expand **TLS Certificates & Auth Token** to load the system **Let's Encrypt Root CA** or upload `tc.trust`, `tc.crt`, and `tc.key`).
   * Click **Save All & Restart Basic Station**.
6. *(Optional)* Open **LoRa Whitelist** from the left menu to restrict packet forwarding to specific `DevAddr` ranges (e.g., `00000000-01FFFFFF`) or individual 8-character device addresses — changes take effect immediately without restarting the service.
7. Register the displayed **Gateway EUI** in your LoRaWAN Network Server (ChirpStack, TTN, etc.).

---

## Credits & Acknowledgments
This image is built upon existing open-source projects. Special thanks to their authors and maintainers:
* **Cockpit Project** — for the lightweight, modular Linux web management interface. This image adds a custom configuration plugin (`/usr/share/cockpit/basicstation`) for managing LoRa Basics Station and local device whitelisting.
* **Semtech LoRa Basics Station** & **`sx1302_hal`** — for the LoRaWAN packet forwarder and concentrator hardware abstraction layer.
* **Raspberry Pi OS** & **PiShrink** — for the base operating system and image shrinking utility.
---

## Repository Structure & GPL-3.0 Source Compliance

All pre-built SD card `.img` releases are compiled directly from the source code and patches published in this repository in compliance with the **GNU General Public License v3.0 (GPL-3.0)**:

* **`patches/0001-local-devaddr-whitelist.patch`** — Source patch for `src/lora.c` based on **Semtech LoRa Basics™ Station v2.0.6** (`platform=corecell`, `variant=std`). Adds `check_local_devaddr_whitelist()` for real-time, zero-restart uplink filtering via `/opt/basicstation/whitelist.conf`.
* **`patches/0002-sx1302-hal-temp-sensor-fallback.patch`** — Source patch for `libloragw/src/loragw_hal.c` (`sx1302_hal` V2.1.0, applied on top of Basics Station `V2.1.0-corecell.patch`) providing a `25.0 °C` fallback when no onboard STTS751 I2C temperature sensor is present.
* **`cockpit-basicstation/`** — Complete web management plugin (`index.html`, `app.js`, `whitelist.html`, `whitelist.js`, `style.css`, `manifest.json`) installed to `/usr/share/cockpit/basicstation/`.
* **`config/`** — Default concentrator hardware configuration (`station.conf` for SX1302/SX1303 SPI & radio channels) and concentrator GPIO reset script (`reset_lgw.sh`).
* **`systemd/`** — Service definitions (`basicstation.service` for automatic startup and `gateway-firstboot.service` + `gateway-firstboot.sh` for unique per-device key generation on first boot).

## OTAA Devices & Local `DevAddr` Whitelist Behavior

* **Join Requests (`MHDR = 0x00`) Always Pass:** OTAA `Join Request` frames do not carry a `DevAddr` (they contain `JoinEUI` and `DevEUI`). The local whitelist filter applies **exclusively to uplink data frames (`FRAMETYPE_DAUP` / `FRAMETYPE_DCUP`)**, so OTAA `Join Request` frames are always forwarded to the LNS (unless filtered by LNS `JoinEUI` rules).
* **Allowing OTAA Data Traffic:** Once an OTAA join succeeds, the LNS assigns a dynamic `DevAddr` to the end-device. To allow subsequent data uplinks from OTAA nodes, add your LNS `DevAddr` allocation range to `/opt/basicstation/whitelist.conf` (for ChirpStack default NetID `000000`, click **"+ Add ChirpStack Range (`00000000-01FFFFFF`)"** in the Cockpit *Whitelist* tab; for TTN (NetID `000013`) add `26000000-27FFFFFF`). The range start must not be greater than the range end — the Whitelist tab rejects reversed ranges.

---

## Default Credentials & First-Boot Security

* **Default Login:** `user` / `user` (`root` login is locked and disabled via SSH by default).
* **Recommended Immediate Password Change:** Immediately after first boot, log in via SSH (`ssh user@<gateway-ip>`) or Cockpit Terminal (`https://<gateway-ip>:9090`) and change the default password using `passwd`.
* **Unique Per-Device Identity:** On first boot, `systemd` automatically initializes a fresh `/etc/machine-id`, while `gateway-firstboot.service` generates unique SSH host keys (`/etc/ssh/ssh_host_*`) and triggers a new self-signed TLS certificate for Cockpit.

---

## License

* **Custom Code & Configuration (GPL-3.0):** The custom Cockpit Web UI plugin (`cockpit-basicstation/`), HAL/whitelist source patches (`patches/`), systemd units (`systemd/`), and build configuration are licensed under the **GNU General Public License v3.0 (GPL-3.0)** — you are free to use, modify, and redistribute them under the terms of the GPL-3.0 license.
* **Upstream Components (BSD-3-Clause):** **Semtech LoRa Basics™ Station** and **`sx1302_hal`** remain subject to their original **Semtech BSD-3-Clause** licenses.

