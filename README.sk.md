![RPi SX1302 / SX1303 LoRa Basics Station & Cockpit Web UI](banner.svg)

🇬🇧 [English](README.md) | 🇸🇰 **Slovensky**

# Raspberry Pi SX1302 / SX1303 — LoRa Basics Station imidž a Cockpit webové rozhranie

Hotový 64-bitový Raspberry Pi OS Lite imidž (`rpi-sx1302-basicstation-cockpit-v1.0.img.xz`) s predkompilovaným **Semtech LoRa Basics Station (v2.0.6)** a vlastným dvojjazyčným (**SK / EN**) **Cockpit webovým pluginom** pre správu LoRaWAN brán **RAK7248 / RAK Hotspot V2** a ďalších SX1302/SX1303 koncentrátorov.

---

## Hlavné vlastnosti
* **Plug & Play imidž:** Nie je potrebná žiadna kompilácia ani práca v príkazovom riadku. Stačí zapísať `.img.xz` na microSD kartu, zapnúť bránu a všetko nastaviť cez prehliadač.
* **Opravená Semtech HAL knižnica (`libloragw`):** Obsahuje úpravu pre dosky bez osadeného I2C teplotného senzora (STTS751), ktorá odstraňuje chyby `no temperature sensor found` a `lgw_receive` použitím predvolenej teploty `25.0 °C`.
* **Vlastné Cockpit webové rozhranie (`:9090`):**
  * **Prepínanie jazyka (`SK` / `EN`):** Okamžité prepnutie rozhrania medzi slovenčinou a angličtinou v pravom hornom rohu.
  * **Predvolené frekvenčné pásma:** Šablóny pre regióny **EU868**, **US915**, **AU915** a **AS923** jedným klikom (`station.conf`).
  * **Vyčítanie EUI jedným klikom:** Prečíta hardvérové EUI priamo z kremíka čipu SX1302 a automaticky ho vloží do `station.conf`.
  * **Nastavenie GPIO pinov:** Jednoduchá zmena Reset pinu (predvolene `25` pre RAK7248/RAK2287) a voliteľného Enable/Power pinu (napr. `18`).
  * **Prepínač LNS servera:** Nastavenie `tc.uri` (`ws://` alebo `wss://`) s predvolenými vzormi.
  * **Správa systému:** Zmena názvu zariadenia (hostname), reštart služby `basicstation` a živý výpis logov z `journalctl` priamo v prehliadači.

---

## Hardvérová kompatibilita

> **Upozornenie:** Tento imidž bol fyzicky otestovaný a overený **výhradne na zariadení RAK7248 / RAK Hotspot V2** (Raspberry Pi 4 + RAK2287 SPI). Keďže však Cockpit plugin umožňuje nastaviť ľubovoľné Reset a Enable GPIO piny, mal by fungovať na každej bráne s Raspberry Pi 4 / CM4, ktorá používa SPI koncentrátor **Semtech SX1302 alebo SX1303**.

| Hardvér / Miner | Koncentrátor | Reset GPIO | Enable / Power GPIO | Stav |
| :--- | :--- | :---: | :---: | :--- |
| **RAK7248 / RAK Hotspot V2** | RAK2287 (SX1302 SPI) | `25` | *(prázdne)* | **Otestované a overené** |
| **MNTD. Goldspot / Blackspot** | RAK2287 (SX1302 SPI) | `25` | *(prázdne)* | Neotestované (zhodný HW) |
| **RPi 4 + RAK2287 Pi HAT** | RAK2287 (SX1302 SPI) | `25` | *(prázdne)* | Neotestované (zhodný HW) |
| **SenseCAP M1** | WM1302 (SX1302 SPI) | `17` | `18` | Neotestované (upraviť GPIO v UI) |
| **RPi 4 + Seeed WM1302 HAT** | WM1302 (SX1302 SPI) | `17` | `18` | Neotestované (upraviť GPIO v UI) |
| **RPi 4 + Dragino PG1302** | PG1302 (SX1302 SPI) | `17` | `27` alebo `18` | Neotestované (upraviť GPIO v UI) |
| **Pisces P100 / Controllino** | SX1302 SPI | `17` | *(prázdne)* | Neotestované (upraviť GPIO v UI) |
| **Nebra Indoor / Outdoor Gen1** | SX1302 SPI | `17` alebo `25` | *(prázdne)* | Neotestované (upraviť GPIO v UI) |

### Nepodporovaný hardvér
* **Staršie brány s čipom SX1301** (napr. RAK7246, RAK2245, Helium Hotspot V1) — vyžadujú knižnicu `lgw1301` namiesto `corecell`.
* **USB verzie koncentrátorov** (napr. RAK2287 USB) — predvolená konfigurácia používa SPI (`/dev/spidev0.0`).
* **Minery bez Raspberry Pi CPU** (napr. Bobcat Miner 300, Linxdot, Browan MerryIoT).

---

## Predvolené prihlasovacie údaje a porty
* **Webové rozhranie (Cockpit):** `https://<IP-BRANY>:9090`
* **Používateľ (SSH aj Web UI):** `user` / heslo: `user` *(pre ukladanie zmien v Cockpite klikni v hornej lište na **Turn on administrative access**)*
* **Heslo pre `root`:** `toor`

---

## Zápis imidžu na microSD kartu (podporované programy)
Stiahni súbor `rpi-sx1302-basicstation-cockpit-v1.0.img.xz` zo sekcie **Releases** a zapíš ho na microSD kartu (minimálne 4 GB) pomocou ľubovoľného z nasledujúcich programov (súbor netreba vopred rozbaľovať):

* **Raspberry Pi Imager** *(Windows / macOS / Linux)*:
  1. V položke **Operating System** zvoľ úplne dole **Use custom** a vyber stiahnutý `.img.xz` súbor.
  2. Vyber cieľovú microSD kartu a klikni na **Next**.
  3. **Dôležité:** Pri otázke *"Would you like to apply OS customisation settings?"* klikni na **NO**, aby sa neprepísali prednastavené účty a konfigurácia Cockpitu.
* **BalenaEtcher** *(Windows / macOS / Linux)*:
  1. Klikni na **Flash from file** a vyber súbor `.img.xz`.
  2. Vyber microSD kartu a klikni na **Flash!**.
* **Rufus** *(Windows)*:
  1. V poli **Device** vyber svoju microSD kartu.
  2. Klikni na **SELECT** a vyber súbor `.img.xz`.
  3. Rufus sa automaticky prepne do režimu **DD Image mode** (voľby schémy partícií a súborového systému zostanú sivé – pri hotových obrazoch disku je to správne).
  4. Klikni na **START** a potvrď upozornenie o prepísaní karty.

---

## Rýchly návod na spustenie
1. **Pred zapnutím napájania vždy pripoj LoRa anténu!**
2. Vlož zapísanú microSD kartu do brány, pripoj Ethernet a zapni napájanie *(pri prvom štarte sa systémová partícia automaticky roztiahne na celú kapacitu microSD karty)*.
3. V DHCP tabuľke svojho routera zisti IP adresu brány a otvor `https://<IP-BRANY>:9090` (potvrď bezpečnostnú výnimku pre self-signed certifikát).
4. Prihlás sa ako `user` (heslo `user`) a v hornej lište povoľ **Administrative access**.
5. V ľavom menu otvor **LoRa Basic Station**:
   * Nastav unikátny **Hostname** (napr. `RAK7248-1`).
   * Skontroluj **Reset GPIO pin** (`25` pre RAK2287/RAK7248, prípadne nastav podľa tabuľky vyššie).
   * Vyber svoje regionálne **frekvenčné pásmo** (**EU868**, **US915**, **AU915** alebo **AS923**).
   * Klikni na **Vyčítať EUI z čipu SX1302 a vložiť do configu**, čím sa automaticky vyplní `routerid`.
   * Zadaj adresu svojho **LNS servera** (napr. `ws://tvoj-lns-server:3001` alebo `wss://...`).
   * Klikni na **Uložiť všetko a reštartovať Basic Station**.
6. Zaregistrované **Gateway EUI** pridaj do svojho LoRaWAN Network Servera (ChirpStack, TTN a pod.).

---

## Poďakovanie a použité projekty
Tento imidž stavia na existujúcich open-source projektoch. Veľká vďaka patrí ich autorom a správcom:
* **[Cockpit Project](https://cockpit-project.org)** — za ľahké a modulárne webové rozhranie pre správu Linuxu. Tento imidž doň iba dopĺňa jednoduchý konfiguračný modul (`/usr/share/cockpit/basicstation`) na ovládanie a nastavenie LoRa Basics Station.
* **[Semtech LoRa Basics Station](https://github.com)** & **`sx1302_hal`** — za LoRaWAN packet forwarder a hardvérovú vrstvu pre koncentrátory.
* **[Raspberry Pi OS](https://raspberrypi.com)** & **[PiShrink](https://github.com)** — za základný operačný systém a nástroj na zmenšenie obrazu disku.

---

## Licencia
Tento projekt (vlastný Cockpit plugin, úprava HAL knižnice a konfigurácia) je zverejnený ako slobodný open-source softvér pod licenciou **GNU General Public License v3.0 (GPL-3.0)** — môžete ho voľne používať, upravovať a ďalej šíriť bez akýchkoľvek obmedzení.

