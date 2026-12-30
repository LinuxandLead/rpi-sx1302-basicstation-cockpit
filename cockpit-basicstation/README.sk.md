![RPi SX1302 / SX1303 LoRa Basics Station & Cockpit Web UI](banner.jpg)

🇬🇧 [English](README.md) | 🇸🇰 **Slovensky**

# Raspberry Pi SX1302 / SX1303 — LoRa Basics Station Image & Cockpit Web UI

Pripravený 64-bitový obraz systému Raspberry Pi OS Lite (`rpi-sx1302-basicstation-cockpit-v1.2.1.img.xz`) s predkompilovaným **Semtech LoRa Basics Station (v2.0.6)** a vlastným dvojjazyčným (**SK / EN**) **Cockpit Web UI pluginom** na správu **RAK7248 / RAK Hotspot V2** a ďalších SX1302/SX1303 brán.

---

## Kľúčové vlastnosti
* **Plug & Play obraz systému:** Žiadna ručná kompilácia ani zložité nastavovanie v príkazovom riadku. Súbor `.img.xz` stačí zapísať na microSD kartu, spustiť bránu a všetko nastaviť vo webovom prehliadači.
* **Upravený Semtech HAL (`libloragw`):** Obsahuje vlastný patch pre dosky koncentrátorov bez integrovaného I2C teplotného senzora (STTS751), čím predchádza chybám `no temperature sensor found` a `lgw_receive` použitím predvolenej teploty `25.0 °C`.
* **Lokálny `DevAddr` whitelist na bráne (upravený `lora.c`):** Podporuje filtrovanie prichádzajúcich LoRaWAN paketov priamo na bráne cez súbor `/opt/basicstation/whitelist.conf` (akceptuje rozsahy `OD-DO` v HEX aj samostatné 8-znakové adresy zariadení) s okamžitým načítaním bez reštartu služby.
* **Vlastné webové rozhranie Cockpit (`:9090`):**
  * **Dvojjazyčné rozhranie (`SK` / `EN`):** Prepínanie medzi slovenčinou a angličtinou v pravom hornom rohu pluginu.
  * **Šablóny frekvenčných pásiem:** Nastavenie pre **EU868**, **US915**, **AU915** a **AS923** (`station.conf`) jedným klikom.
  * **Vyčítanie EUI čipu SX1302 jedným klikom:** Automaticky vyčíta 16-znakové EUI priamo z čipu koncentrátora cez SPI a zapíše ho do `routerid` v `station.conf`.
  * **Konfigurácia GPIO pinov:** Jednoduché nastavenie Reset GPIO (predvolene `25` pre RAK7248/RAK2287) a voliteľného Enable/Power GPIO (napr. `18`).
  * **Správa LNS servera a TLS / mTLS certifikátov:** Nastavenie `tc.uri` a správa súborov `tc.trust`, `tc.crt` a `tc.key` priamo v prehliadači (vrátane nahrávania súborov a tlačidla na vloženie systémového **Let's Encrypt Root CA**).
  * **Záložka LoRa Whitelist:** Samostatná karta v menu na zapnutie/vypnutie lokálneho filtra a správu povolených rozsahov `DevAddr` alebo konkrétnych komerčných meračov bez reštartu `basicstation.service`.
  * **Správa systému:** Zmena názvu zariadenia (Hostname), reštart služby `basicstation.service` a živé logy z `journalctl` priamo v prehliadači.

---

## História verzií
* **`v1.2.1`:** Pridaná služba `gateway-firstboot.service` na vygenerovanie unikátneho `/etc/machine-id`, SSH host kľúčov a TLS certifikátu Cockpitu pri prvom štarte; účet `root` je v predvolenom stave zamknutý.
* **`v1.2.0`:** Pridané vlastné lokálne filtrovanie `DevAddr` priamo v C kóde brány (`/opt/basicstation/whitelist.conf`) s okamžitou aplikáciou bez reštartu služby a samostatná záložka **LoRa Whitelist** v Cockpite.
* **`v1.1.0`:** Pridaná kompletná správa **TLS / mTLS certifikátov a Auth Tokenov** (`tc.trust`, `tc.crt`, `tc.key`), nahrávanie súborov a tlačidlo na vloženie systémového **Let's Encrypt Root CA** vo webovom rozhraní.
* **`v1.0.0`:** Úvodné vydanie so 64-bitovým Raspberry Pi OS Lite, upraveným `sx1302_hal` (`25.0 °C` záloha pri chýbajúcom senzore) a dvojjazyčným (**SK / EN**) konfiguračným pluginom v Cockpite.

---

## Ukážky rozhrania (Screenshots)

### Hlavné rozhranie správy v Cockpite
![Cockpit LoRa Basic Station Web UI](images/cockpit-ui-main.png)

### Správa TLS / mTLS certifikátov a tokenov
![Cockpit TLS Certificate Manager](images/cockpit-ui-tls.png)

### Správa lokálneho DevAddr whitelistu
![Cockpit LoRa Whitelist Manager](images/cockpit-ui-whitelist.png)

---

## Hardvérová kompatibilita

> **Poznámka:** Tento obraz systému bol fyzicky otestovaný a overený **iba na RAK7248 / RAK Hotspot V2** (Raspberry Pi 4 + RAK2287 SPI). Keďže však Cockpit plugin umožňuje nastaviť vlastné Reset a Enable GPIO piny, mal by fungovať na každej bráne s Raspberry Pi 4 / CM4 a koncentrátorom **Semtech SX1302 alebo SX1303** pripojeným cez SPI.
>
> *Otestovali ste tento obraz na inej SX1302/SX1303 bráne? Otvorte prosím **Issue** na GitHube a podeľte sa o funkčné nastavenie GPIO pinov, radi túto tabuľku doplníme!*

| Hardvér / Miner | Koncentrátor | Reset GPIO | Enable / Power GPIO | Stav |
| :--- | :--- | :---: | :---: | :--- |
| **RAK7248 / RAK Hotspot V2** | RAK2287 (SX1302 SPI) | `25` | *(prázdne)* | **Otestované a overené** |
| **MNTD. Goldspot / Blackspot** | RAK2287 (SX1302 SPI) | `25` | *(prázdne)* | Neotestované (identický HW) |
| **RPi 4 + RAK2287 Pi HAT** | RAK2287 (SX1302 SPI) | `25` | *(prázdne)* | Neotestované (identický HW) |
| **SenseCAP M1** | WM1302 (SX1302 SPI) | `17` | `18` | Neotestované (upraviť GPIO v UI) |
| **RPi 4 + Seeed WM1302 HAT** | WM1302 (SX1302 SPI) | `17` | `18` | Neotestované (upraviť GPIO v UI) |
| **RPi 4 + Dragino PG1302** | PG1302 (SX1302 SPI) | `17` | `27` alebo `18` | Neotestované (upraviť GPIO v UI) |
| **COTX-X3** | SX1302 SPI | `23` alebo `17` | *(prázdne)* | Neotestované (upraviť GPIO v UI) |
| **Pisces P100 / Controllino** | SX1302 SPI | `17` | *(prázdne)* | Neotestované (upraviť GPIO v UI) |
| **Nebra Indoor / Outdoor Gen1 (RPi)** | SX1302 SPI | `17` alebo `25` | *(prázdne)* | Neotestované (iba RPi CM3+/CM4) |

### Nepodporovaný hardvér
* **Staršie SX1301 brány** (napr. RAK7246, RAK2245, Helium Hotspot V1) — vyžadujú `lgw1301` namiesto `corecell`.
* **USB koncentrátory** (napr. RAK2287 USB) — predvolená konfigurácia používa SPI (`/dev/spidev0.0`).
* **Minery bez Raspberry Pi** (napr. Bobcat Miner 300, Linxdot, Browan MerryIoT, Nebra Rock Pi verzia).

---

## Zápis obrazu na SD kartu (podporované nástroje)
Stiahnite si najnovší súbor `rpi-sx1302-basicstation-cockpit-v1.2.1.img.xz` zo sekcie **Releases** a zapíšte ho na microSD kartu (minimálne 8 GB) pomocou ktoréhokoľvek z nasledujúcich programov (súbor netreba vopred rozbaľovať):

* **Raspberry Pi Imager** *(Windows / macOS / Linux)*:
  1. Zvoľte **Operating System -> Use custom** a vyberte stiahnutý súbor `.img.xz`.
  2. Vyberte svoju microSD kartu a kliknite na **Next**.
  3. **Dôležité:** Pri otázke *"Would you like to apply OS customisation settings?"* zvoľte **NO** (aby ste neprepísali prednastavené používateľské účty a konfiguráciu Cockpitu).
* **BalenaEtcher** *(Windows / macOS / Linux)*:
  1. Kliknite na **Flash from file** a vyberte súbor `.img.xz`.
  2. Vyberte svoju microSD kartu a kliknite na **Flash!**.
  *(Poznámka: Na novších linuxových distribúciách môžu staršie verzie BalenaEtcher AppImage zlyhať s chybou práv zapisovača — v takom prípade použite Raspberry Pi Imager alebo kombináciu `xzcat` + `dd`.)*
* **Rufus** *(Windows)*:
  1. V poli **Device** vyberte svoju microSD kartu.
  2. Kliknite na **SELECT** a zvoľte súbor `.img.xz`.
  3. Rufus sa automaticky prepne do režimu **DD Image mode** (voľby schémy partícií a súborového systému budú sivé — pri surových obrazoch disku je to správne).
  4. Kliknite na **START** a potvrďte upozornenie.

---

## Rýchly štart
1. **Pred zapnutím napájania pripojte LoRa anténu!**
2. Vložte zapísanú microSD kartu do brány, pripojte sieťový kábel (Ethernet) a zapnite napájanie *(pri prvom štarte sa koreňový súborový systém automaticky roztiahne na celú kapacitu microSD karty)*.
3. Zistite IP adresu brány v DHCP tabuľke vášho routera a otvorte port `9090` vo webovom prehliadači (potvrďte bezpečnostné upozornenie na self-signed TLS certifikát).
4. Prihláste sa ako `user` (heslo `user`), v hornej časti stránky kliknite na **Turn on administrative access** a potvrďte heslom `user`.
5. V ľavom menu otvorte **LoRa Basic Station** (v pravom hornom rohu si môžete prepnúť jazyk **SK** / **EN**):
   * Nastavte jedinečný **Názov zariadenia (Hostname)** (napr. `RAK7248-1`).
   * Skontrolujte **Reset GPIO pin** (`25` pre RAK7248 / RAK2287 alebo upravte podľa tabuľky vyššie).
   * Zvoľte regionálnu **Šablónu frekvenčného pásma** (**EU868**, **US915**, **AU915** alebo **AS923**).
   * Kliknite na **Vyčítať EUI z čipu SX1302 a vložiť do configu**, čím sa automaticky vyplní váš `routerid`.
   * Zadajte adresu vášho **LNS servera** (pre šifrované spojenie rozbaľte sekciu **TLS Certifikáty & Auth Token** a vložte systémový **Let's Encrypt Root CA** alebo nahrajte súbory `tc.trust`, `tc.crt` a `tc.key`).
   * Kliknite na **Uložiť všetko a reštartovať Basic Station**.
6. *(Voliteľné)* V ľavom menu otvorte **LoRa Whitelist**, ak chcete obmedziť preposielanie paketov iba na konkrétne rozsahy `DevAddr` (napr. `00000000-01FFFFFF`) alebo jednotlivé 8-znakové adresy zariadení — zmeny sa prejavia okamžite bez reštartu služby.
7. Zobrazené **Gateway EUI** zaregistrujte vo svojom LoRaWAN Network Serveri (ChirpStack, TTN a pod.).

---

## Poďakovanie a použité projekty
Tento obraz systému stavia na existujúcich open-source projektoch. Veľká vďaka patrí ich autorom a správcom:
* **Cockpit Project** — za ľahké a modulárne webové rozhranie pre správu Linuxu. Tento obraz doň iba dopĺňa jednoduchý konfiguračný modul (`/usr/share/cockpit/basicstation`) na ovládanie LoRa Basics Station a lokálneho whitelistu.
* **Semtech LoRa Basics Station** & **`sx1302_hal`** — za LoRaWAN packet forwarder a hardvérovú vrstvu pre koncentrátory.
* **Raspberry Pi OS** & **PiShrink** — za základný operačný systém a nástroj na zmenšenie obrazu disku.

---

## Štruktúra repozitára a súlad s licenciou GPL-3.0

Všetky publikované SD obrazy (`.img`) v sekcii Releases sú skompilované priamo zo zdrojových kódov a patchov zverejnených v tomto repozitári v súlade s licenciou **GNU General Public License v3.0 (GPL-3.0)**:

* **`patches/0001-local-devaddr-whitelist.patch`** — Zdrojový patch pre súbor `src/lora.c` založený na **Semtech LoRa Basics™ Station v2.0.6** (`platform=corecell`, `variant=std`). Pridáva funkciu `check_local_devaddr_whitelist()` pre okamžité filtrovanie prichádzajúcich paketov cez `/opt/basicstation/whitelist.conf` bez reštartu služby.
* **`patches/0002-sx1302-hal-temp-sensor-fallback.patch`** — Zdrojový patch pre súbor `libloragw/src/loragw_hal.c` (`sx1302_hal` V2.1.0, aplikuje sa po `V2.1.0-corecell.patch` z Basics Station), ktorý zabezpečuje predvolenú teplotu `25.0 °C` pri chýbajúcom I2C teplotnom senzore STTS751.
* **`cockpit-basicstation/`** — Kompletný webový plugin pre Cockpit (`index.html`, `app.js`, `whitelist.html`, `whitelist.js`, `style.css`, `manifest.json`), ktorý sa inštaluje do `/usr/share/cockpit/basicstation/`.
* **`config/`** — Predvolená hardvérová konfigurácia koncentrátora (`station.conf` pre SX1302/SX1303 SPI a rádiové kanály) a resetovací skript koncentrátora (`reset_lgw.sh`).
* **`systemd/`** — Definície systémových služieb (`basicstation.service` pre automatické spúšťanie brány a `gateway-firstboot.service` + `gateway-firstboot.sh` na vygenerovanie unikátnych kľúčov pri prvom štarte).

## Správanie OTAA zariadení pri zapnutom lokálnom whiteliste

* **Join Request pakety (`MHDR = 0x00`) prechádzajú vždy:** OTAA `Join Request` neobsahuje `DevAddr` (obsahuje iba `JoinEUI` a `DevEUI`). Lokálny filter sa aplikuje **výhradne na dátové uplink rámce (`FRAMETYPE_DAUP` / `FRAMETYPE_DCUP`)**, takže žiadosť o pripojenie (Join) brána vždy prepustí na LNS.
* **Povolenie dátovej prevádzky OTAA uzlov:** Po úspešnom OTAA Joine pridelí LNS zariadeniu dynamickú adresu `DevAddr`. Aby brána nezahadzovala následné dátové pakety nového OTAA uzla, pridajte do whitelistu celý prideľovací rozsah vášho LNS (pre predvolený ChirpStack NetID `000000` stačí v záložke *Whitelist* kliknúť na **„+ Pridať rozsah ChirpStack (00000000-01FFFFFF)“**; pre TTN (NetID `000013`) pridajte `26000000-27FFFFFF`). Začiatok rozsahu nesmie byť väčší ako jeho koniec — záložka *Whitelist* obrátený rozsah odmietne.

## Predvolené prihlasovacie údaje a bezpečnosť pri prvom štarte

* **Predvolený účet:** `user` / `user` (účet `root` je v predvolenom stave zamknutý a zakázaný v SSH).
* **Odporúčaná okamžitá zmena hesla:** Ihneď po prvom spustení brány sa prihláste cez SSH (`ssh user@<IP_BRANY>`) alebo cez terminál v Cockpite (`https://<IP_BRANY>:9090`) a zmeňte predvolené heslo príkazom `passwd`.
* **Unikátna identita každej brány:** Pri prvom štarte `systemd` automaticky vygeneruje nový `/etc/machine-id`, zatiaľ čo služba `gateway-firstboot.service` vytvorí unikátne SSH host kľúče (`/etc/ssh/ssh_host_*`) a zabezpečí vygenerovanie nového TLS certifikátu pre Cockpit.

---

## Licencia

* **Vlastný kód a konfigurácia (GPL-3.0):** Vlastný webový plugin pre Cockpit (`cockpit-basicstation/`), zdrojové patche pre HAL a whitelist (`patches/`), systemd jednotky (`systemd/`) a konfigurácia obrazu sú zverejnené pod licenciou **GNU General Public License v3.0 (GPL-3.0)** — môžete ich voľne používať, upravovať a ďalej šíriť za podmienok licencie GPL-3.0.
* **Pôvodné komponenty tretích strán (BSD-3-Clause):** Knižnice **Semtech LoRa Basics™ Station** a **`sx1302_hal`** podliehajú svojim pôvodným licenciám **Semtech BSD-3-Clause**.

