const fUri = cockpit.file("/opt/basicstation/tc.uri", { superuser: "try" });
const fConf = cockpit.file("/opt/basicstation/station.conf", { superuser: "try" });
const fRst = cockpit.file("/opt/basicstation/reset_lgw.sh", { superuser: "try" });
const fTrust = cockpit.file("/opt/basicstation/tc.trust", { superuser: "try" });
const fCrt = cockpit.file("/opt/basicstation/tc.crt", { superuser: "try" });
const fKey = cockpit.file("/opt/basicstation/tc.key", { superuser: "try" });

const I18N = {
  sk: {
    title: "LoRa Basic Station — Správa brány",
    hostLbl: "Názov zariadenia (Hostname)",
    btnHost: "Uložiť Hostname",
    gpioLbl: "GPIO Reset / Enable piny koncentrátora (reset_lgw.sh)",
    rstHint: "Reset GPIO pin (RAK7248/RAK2287 = 25)",
    enHint: "Enable / Power GPIO pin (voliteľné, napr. 18)",
    gpioHint: "Upraví /opt/basicstation/reset_lgw.sh pri uložení celej konfigurácie.",
    uriLbl: "LNS Server URI (tc.uri)",
    uriHint: "Zadajte adresu LNS servera vrátane portu (napr. ws://server:3001 alebo wss://server:8887).",
    btnWs: "Vzor: Produkčný WS",
    btnWss: "Vzor: Produkčný WSS (TLS)",
    btnLocal: "Vzor: Lokálny test (192.168.1.100)",
    tlsSum: "TLS Certifikáty & Auth Token (voliteľné pre wss://)",
    btnLeCa: "Vložiť systémový Let's Encrypt Root CA",
    btnTlsClear: "Vymazať všetky certifikáty",
    pinEnPh: "prázdne = nepoužiť",
    trustLbl: "tc.trust (Server Root CA certifikát — ca.pem)",
    crtLbl: "tc.crt (Klientský certifikát brány — len pre mTLS, cert.pem)",
    crtPh: "-----BEGIN CERTIFICATE----- ... (voliteľné)",
    keyLbl: "tc.key (Súkromný kľúč pre mTLS alebo TTN Authorization: Bearer token)",
    keyPh: "-----BEGIN PRIVATE KEY----- alebo Authorization: Bearer NNSXS...",
    confLbl: "Konfigurácia rádia a brány (station.conf)",
    bandLbl: "Predvolené pásmo:",
    btnEui: "Vyčítať EUI z čipu SX1302 a vložiť do configu",
    btnSave: "Uložiť všetko a reštartovať Basic Station",
    btnLogs: "Obnoviť log",
    logsLbl: "Posledné logy služby (journalctl -u basicstation)",
    msgHostRun: "Mením hostname...",
    msgHostOk: "Hostname úspešne zmenený na: ",
    msgEuiRun: "Zastavujem službu a čítam EUI priamo z čipu SX1302...",
    msgEuiOk: "Vyčítané EUI: ",
    msgEuiNote: " (nezabudni kliknúť na Uložiť a reštartovať)",
    msgSaveRun: "Ukladám konfiguráciu, certifikáty a reštartujem Basic Station...",
    msgSaveOk: "Všetko uložené a služba reštartovaná!",
    msgLeOk: "Systémový Let's Encrypt CA certifikát vložený do tc.trust.",
    msgTlsCleared: "Polia certifikátov vyčistené (nezabudni kliknúť na Uložiť).",
    msgErr: "Chyba: "
  },
  en: {
    title: "LoRa Basic Station — Gateway Management",
    hostLbl: "Device Hostname",
    btnHost: "Save Hostname",
    gpioLbl: "Concentrator GPIO Reset / Enable Pins (reset_lgw.sh)",
    rstHint: "Reset GPIO pin (RAK7248/RAK2287 = 25)",
    enHint: "Enable / Power GPIO pin (optional, e.g. 18)",
    gpioHint: "Updates /opt/basicstation/reset_lgw.sh when saving full configuration.",
    uriLbl: "LNS Server URI (tc.uri)",
    uriHint: "Enter LNS server URI including port (e.g. ws://server:3001 or wss://server:8887).",
    btnWs: "Preset: Production WS",
    btnWss: "Preset: Production WSS (TLS)",
    btnLocal: "Preset: Local Test (192.168.1.100)",
    tlsSum: "TLS Certificates & Auth Token (optional for wss://)",
    btnLeCa: "Insert System Let's Encrypt Root CA",
    btnTlsClear: "Clear All Certificates",
    pinEnPh: "empty = unused",
    trustLbl: "tc.trust (Server Root CA Certificate — ca.pem)",
    crtLbl: "tc.crt (Gateway Client Certificate — mTLS only, cert.pem)",
    crtPh: "-----BEGIN CERTIFICATE----- ... (optional)",
    keyLbl: "tc.key (Private Key for mTLS or TTN Authorization: Bearer token)",
    keyPh: "-----BEGIN PRIVATE KEY----- or Authorization: Bearer NNSXS...",
    confLbl: "Radio & Gateway Configuration (station.conf)",
    bandLbl: "Band preset:",
    btnEui: "Read SX1302 Chip EUI & Insert into Config",
    btnSave: "Save All & Restart Basic Station",
    btnLogs: "Refresh Logs",
    logsLbl: "Recent Service Logs (journalctl -u basicstation)",
    msgHostRun: "Changing hostname...",
    msgHostOk: "Hostname successfully changed to: ",
    msgEuiRun: "Stopping service and reading EUI from SX1302 chip...",
    msgEuiOk: "Read EUI: ",
    msgEuiNote: " (remember to click Save & Restart)",
    msgSaveRun: "Saving configuration, certificates and restarting Basic Station...",
    msgSaveOk: "All saved and service restarted!",
    msgLeOk: "System Let's Encrypt CA certificate inserted into tc.trust.",
    msgTlsCleared: "Certificate fields cleared (remember to click Save).",
    msgErr: "Error: "
  }
};

let curLang = localStorage.getItem("bs_lang") || "sk";

function applyLang(lang) {
  curLang = lang;
  localStorage.setItem("bs_lang", lang);
  const t = I18N[lang];
  const map = {
    "t-title": t.title, "t-host-lbl": t.hostLbl, "btn-host": t.btnHost,
    "t-gpio-lbl": t.gpioLbl, "t-rst-hint": t.rstHint, "t-en-hint": t.enHint,
    "t-gpio-hint": t.gpioHint, "t-uri-lbl": t.uriLbl, "t-uri-hint": t.uriHint,
    "btn-prod-ws": t.btnWs, "btn-prod-wss": t.btnWss, "btn-local": t.btnLocal,
    "t-tls-sum": t.tlsSum, "btn-le-ca": t.btnLeCa, "btn-tls-clear": t.btnTlsClear,
    "t-trust-lbl": t.trustLbl, "t-crt-lbl": t.crtLbl, "t-key-lbl": t.keyLbl,
    "t-conf-lbl": t.confLbl, "t-band-lbl": t.bandLbl, "btn-eui": t.btnEui,
    "btn-save": t.btnSave, "btn-logs": t.btnLogs, "t-logs-lbl": t.logsLbl
  };
  for (const [k, v] of Object.entries(map)) {
    const el = document.getElementById(k);
    if (el) el.textContent = v;
  }
  const pinEnEl = document.getElementById("pin-en"); if (pinEnEl) pinEnEl.placeholder = t.pinEnPh;
  const tcCrtEl = document.getElementById("tc-crt"); if (tcCrtEl) tcCrtEl.placeholder = t.crtPh;
  const tcKeyEl = document.getElementById("tc-key"); if (tcKeyEl) tcKeyEl.placeholder = t.keyPh;
  document.getElementById("lang-sk").style.background = lang === "sk" ? "#0066cc" : "#3c3f42";
  document.getElementById("lang-en").style.background = lang === "en" ? "#0066cc" : "#3c3f42";
}

function setMsg(text, isErr = false) {
  const m = document.getElementById("msg");
  m.style.color = isErr ? "#f44336" : "#8bc34a";
  m.textContent = text;
}

function applyBandPreset(band) {
  let id = "0000000000000000";
  try {
    const p = JSON.parse(document.getElementById("conf").value);
    if (p.station_conf && p.station_conf.routerid) id = p.station_conf.routerid;
  } catch (e) {}
  const BAND_FREQS = {
    EU868: [867500000, 868500000],
    US915: [902300000, 903000000],
    AU915: [915200000, 915900000],
    AS923: [923200000, 923400000]
  };
  const [f0, f1] = BAND_FREQS[band];
  document.getElementById("conf").value = JSON.stringify({
    SX1302_conf: {
      device: "/dev/spidev0.0", pps: false, lorawan_public: true, clksrc: 0, full_duplex: false,
      radio_0: { type: "SX1250", freq: f0, rssi_offset: -215.4, tx_enable: true, antenna_gain: 2 },
      radio_1: { type: "SX1250", freq: f1, rssi_offset: -215.4, tx_enable: false }
    },
    station_conf: {
      routerid: id, log_file: "stderr", log_level: "INFO", log_size: 10000000, log_rotate: 3,
      radio_init: "/opt/basicstation/reset_lgw.sh"
    }
  }, null, 4);
}
function bindFileReader(inputId, targetId) {
  document.getElementById(inputId).addEventListener("change", (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => { document.getElementById(targetId).value = e.target.result; };
    reader.readAsText(file);
  });
}

applyLang(curLang);
bindFileReader("file-trust", "tc-trust");
bindFileReader("file-crt", "tc-crt");
bindFileReader("file-key", "tc-key");

cockpit.spawn(["hostname"]).then(h => document.getElementById("hostname").value = h.trim());
fUri.read().then(c => { if (c) document.getElementById("uri").value = c.trim(); });
fConf.read().then(c => { if (c) document.getElementById("conf").value = c; });
fTrust.read().then(c => { if (c) document.getElementById("tc-trust").value = c; });
fCrt.read().then(c => { if (c) document.getElementById("tc-crt").value = c; });
fKey.read().then(c => { if (c) document.getElementById("tc-key").value = c; });

fRst.read().then(c => {
  if (!c) return;
  const mRst = c.match(/RST_PIN=(\d+)/) || c.match(/set\s+(\d+)\s+op\s+dh/);
  const mEn = c.match(/EN_PIN=(\d+)/);
  if (mRst) document.getElementById("pin-rst").value = mRst[1];
  if (mEn) document.getElementById("pin-en").value = mEn[1];
});

document.getElementById("lang-sk").addEventListener("click", () => applyLang("sk"));
document.getElementById("lang-en").addEventListener("click", () => applyLang("en"));
document.getElementById("btn-prod-ws").addEventListener("click", () => document.getElementById("uri").value = "ws://lns-server");
document.getElementById("btn-prod-wss").addEventListener("click", () => document.getElementById("uri").value = "wss://lns-server");
document.getElementById("btn-local").addEventListener("click", () => document.getElementById("uri").value = "ws://192.168.1.100:3001");
document.getElementById("btn-tpl-eu").addEventListener("click", () => applyBandPreset("EU868"));
document.getElementById("btn-tpl-us").addEventListener("click", () => applyBandPreset("US915"));
document.getElementById("btn-tpl-au").addEventListener("click", () => applyBandPreset("AU915"));
document.getElementById("btn-tpl-as").addEventListener("click", () => applyBandPreset("AS923"));

document.getElementById("btn-le-ca").addEventListener("click", () => {
  cockpit.file("/etc/ssl/certs/ISRG_Root_X1.pem").read().then(c => {
    if (!c) throw new Error("ISRG_Root_X1.pem not found");
    document.getElementById("tc-trust").value = c;
    setMsg(I18N[curLang].msgLeOk);
  }).catch(e => setMsg(I18N[curLang].msgErr + e.message, true));
});

document.getElementById("btn-tls-clear").addEventListener("click", () => {
  document.getElementById("tc-trust").value = "";
  document.getElementById("tc-crt").value = "";
  document.getElementById("tc-key").value = "";
  setMsg(I18N[curLang].msgTlsCleared);
});

document.getElementById("btn-host").addEventListener("click", () => {
  const newHost = document.getElementById("hostname").value.trim();
  if (!newHost) return;
  setMsg(I18N[curLang].msgHostRun);
  cockpit.spawn(["sh", "-c", `OLD=$(hostname); hostnamectl set-hostname "${newHost}" && sed -i "s/$OLD/${newHost}/g" /etc/hosts`], { superuser: "try" })
    .then(() => setMsg(I18N[curLang].msgHostOk + newHost))
    .catch(e => setMsg(I18N[curLang].msgErr + e.message, true));
});

document.getElementById("btn-eui").addEventListener("click", () => {
  setMsg(I18N[curLang].msgEuiRun);
  const cmd = `systemctl stop basicstation; /opt/basicstation/reset_lgw.sh; BIN=$([ -x /opt/basicstation/chip_id ] && echo /opt/basicstation/chip_id || find /home -name chip_id 2>/dev/null | head -n 1); cd "$(dirname "$BIN")" && "$BIN" -d /dev/spidev0.0 | grep -i "concentrator EUI"`;
  cockpit.spawn(["sh", "-c", cmd], { superuser: "try" }).then(out => {
    const m = out.match(/0x([0-9a-fA-F]{16})/);
    if (!m) throw new Error("EUI not found: " + out);
    const eui = m[1].toLowerCase();
    try {
      const p = JSON.parse(document.getElementById("conf").value);
      p.station_conf.routerid = eui;
      document.getElementById("conf").value = JSON.stringify(p, null, 4);
    } catch (e) {
      document.getElementById("conf").value = document.getElementById("conf").value.replace(/"routerid"\s*:\s*"[^"]*"/, `"routerid": "${eui}"`);
    }
    setMsg(I18N[curLang].msgEuiOk + eui + I18N[curLang].msgEuiNote);
  }).catch(e => setMsg(I18N[curLang].msgErr + e.message, true));
});

function buildResetScript() {
  const rst = document.getElementById("pin-rst").value.trim() || "25";
  const en = document.getElementById("pin-en").value.trim();
  let s = `#!/bin/bash
RST_PIN=${rst}
` + (en ? `EN_PIN=${en}
` : "") + `if command -v pinctrl >/dev/null 2>&1; then
`;
  if (en) s += `    pinctrl set $EN_PIN op dh
    sleep 0.1
`;
  s += `    pinctrl set $RST_PIN op dh
    sleep 0.1
    pinctrl set $RST_PIN op dl
    sleep 0.1
else
`;
  if (en) s += `    gpioset gpiochip0 $EN_PIN=1
    sleep 0.1
`;
  return s + `    gpioset gpiochip0 $RST_PIN=1
    sleep 0.1
    gpioset gpiochip0 $RST_PIN=0
    sleep 0.1
fi
`;
}

function loadLogs() {
  cockpit.spawn(["journalctl", "-u", "basicstation", "-n", "25", "--no-pager"], { superuser: "try" })
    .then(o => document.getElementById("logs").textContent = o)
    .catch(e => document.getElementById("logs").textContent = e.message);
}

document.getElementById("btn-logs").addEventListener("click", loadLogs);

document.getElementById("btn-save").addEventListener("click", () => {
  setMsg(I18N[curLang].msgSaveRun);
  const trustVal = document.getElementById("tc-trust").value.trim();
  const crtVal = document.getElementById("tc-crt").value.trim();
  const keyVal = document.getElementById("tc-key").value.trim();

  const tasks = [
    fUri.replace(document.getElementById("uri").value.trim() + "\n"),
    fConf.replace(document.getElementById("conf").value),
    fRst.replace(buildResetScript()),
    trustVal ? fTrust.replace(trustVal + "\n") : cockpit.spawn(["rm", "-f", "/opt/basicstation/tc.trust"], { superuser: "try" }),
    crtVal ? fCrt.replace(crtVal + "\n") : cockpit.spawn(["rm", "-f", "/opt/basicstation/tc.crt"], { superuser: "try" }),
    keyVal ? fKey.replace(keyVal + "\n") : cockpit.spawn(["rm", "-f", "/opt/basicstation/tc.key"], { superuser: "try" })
  ];

  Promise.all(tasks)
    .then(() => cockpit.spawn(["sh", "-c", "chmod +x /opt/basicstation/reset_lgw.sh && chmod 600 /opt/basicstation/tc.key 2>/dev/null || true; systemctl restart basicstation"], { superuser: "try" }))
    .then(() => { setMsg(I18N[curLang].msgSaveOk); setTimeout(loadLogs, 1500); })
    .catch(e => setMsg(I18N[curLang].msgErr + e.message, true));
});

loadLogs();
setInterval(loadLogs, 5000);
