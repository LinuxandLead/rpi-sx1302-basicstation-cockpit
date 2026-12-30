const fWl = cockpit.file("/opt/basicstation/whitelist.conf", { superuser: "try" });
const I18N = {
  sk: {
    title: "LoRa Whitelist — Filtrovanie zariadení",
    enLbl: "Stav lokálneho filtra (/opt/basicstation/whitelist.conf)",
    enChk: "Povoliť lokálny whitelist (zahadzovať cudzie pakety na bráne)",
    enHint: "Keď je vypnutý, brána preposiela všetky prijaté pakety na LNS. Zmeny platia okamžite bez reštartu služby.",
    devLbl: "Povolené DevAddr adresy a rozsahy (každý riadok 1 položka)",
    btnAddDev: "+ Pridať konkrétne DevAddr",
    btnAddRange: "+ Pridať rozsah ChirpStack (00000000-01FFFFFF)",
    devHint: "Zadajte buď rozsah (OD-DO v HEX, napr. 00000000-01FFFFFF) alebo samostatné 8-znakové DevAddr komerčného zariadenia (napr. 26011A4F).",
    btnSave: "Uložiť whitelist",
    msgSaveRun: "Ukladám whitelist...",
    msgSaveOk: "Whitelist uložený (platí okamžite bez výpadku brány)!",
    msgBadAddr: "Neplatné DevAddr (zadajte presne 8 HEX znakov, napr. 26011A4F).",
    msgBadLine: "Neplatný formát DevAddr: ",
    msgBadRange: "Obrátený rozsah (začiatok > koniec): ",
    msgErr: "Chyba: "
  },
  en: {
    title: "LoRa Whitelist — Device Filtering",
    enLbl: "Local Filter Status (/opt/basicstation/whitelist.conf)",
    enChk: "Enable local whitelist (drop foreign packets on gateway)",
    enHint: "When disabled, the gateway forwards all received packets to the LNS. Changes apply immediately without restarting.",
    devLbl: "Allowed DevAddr Ranges & Single Devices (one per line)",
    btnAddDev: "+ Add Single DevAddr",
    btnAddRange: "+ Add ChirpStack Range (00000000-01FFFFFF)",
    devHint: "Enter either a HEX range (START-END, e.g. 00000000-01FFFFFF) or a single 8-char device DevAddr (e.g. 26011A4F).",
    btnSave: "Save Whitelist",
    msgSaveRun: "Saving whitelist...",
    msgSaveOk: "Whitelist saved (active immediately without service restart)!",
    msgBadAddr: "Invalid DevAddr (enter exactly 8 HEX characters, e.g. 26011A4F).",
    msgBadLine: "Invalid DevAddr format: ",
    msgBadRange: "Reversed range (start > end): ",
    msgErr: "Error: "
  }
};
let curLang = localStorage.getItem("bs_lang") || "sk";
function applyLang(lang) {
  curLang = lang;
  localStorage.setItem("bs_lang", lang);
  const t = I18N[lang];
  const map = { "t-title": t.title, "t-en-lbl": t.enLbl, "t-en-chk": t.enChk, "t-en-hint": t.enHint, "t-dev-lbl": t.devLbl, "btn-add-dev": t.btnAddDev, "btn-add-cs-range": t.btnAddRange, "t-dev-hint": t.devHint, "btn-save": t.btnSave };
  for (const [k, v] of Object.entries(map)) { const el = document.getElementById(k); if (el) el.textContent = v; }
  document.getElementById("lang-sk").style.background = lang === "sk" ? "#0066cc" : "#3c3f42";
  document.getElementById("lang-en").style.background = lang === "en" ? "#0066cc" : "#3c3f42";
}
function setMsg(text, isErr = false) { const m = document.getElementById("msg"); m.style.color = isErr ? "#f44336" : "#8bc34a"; m.textContent = text; }
applyLang(curLang);
fWl.read().then(c => {
  if (!c) return;
  const lines = c.split("\n").map(l => l.trim()).filter(l => l && !l.startsWith("#"));
  if (lines.length > 0) { document.getElementById("wl-enabled").checked = true; document.getElementById("wl-devaddr").value = lines.join("\n"); }
});
document.getElementById("lang-sk").addEventListener("click", () => applyLang("sk"));
document.getElementById("lang-en").addEventListener("click", () => applyLang("en"));
document.getElementById("btn-add-dev").addEventListener("click", () => {
  const raw = document.getElementById("single-dev").value.trim().toUpperCase();
  if (!/^[0-9A-F]{8}$/.test(raw)) { setMsg(I18N[curLang].msgBadAddr, true); return; }
  const ta = document.getElementById("wl-devaddr");
  ta.value = (ta.value.trim() ? ta.value.trim() + "\n" : "") + raw;
  document.getElementById("single-dev").value = "";
  document.getElementById("wl-enabled").checked = true;
  setMsg("");
});
document.getElementById("btn-add-cs-range").addEventListener("click", () => {
  const ta = document.getElementById("wl-devaddr");
  if (!ta.value.includes("00000000-01FFFFFF")) { ta.value = (ta.value.trim() ? ta.value.trim() + "\n" : "") + "00000000-01FFFFFF"; }
  document.getElementById("wl-enabled").checked = true;
});
document.getElementById("btn-save").addEventListener("click", () => {
  setMsg(I18N[curLang].msgSaveRun);
  const enabled = document.getElementById("wl-enabled").checked;
  if (!enabled) {
    cockpit.spawn(["rm", "-f", "/opt/basicstation/whitelist.conf"], { superuser: "try" })
      .then(() => setMsg(I18N[curLang].msgSaveOk)).catch(e => setMsg(I18N[curLang].msgErr + e.message, true));
    return;
  }
  const lines = document.getElementById("wl-devaddr").value.split("\n").map(l => l.trim().toUpperCase()).filter(Boolean);
  for (const line of lines) {
    if (!/^[0-9A-F]{8}$/.test(line) && !/^[0-9A-F]{8}-[0-9A-F]{8}$/.test(line)) { setMsg(I18N[curLang].msgBadLine + line, true); return; }
    // Obrátený rozsah by v lora.c nevyhovel žiadnej adrese -> brána by zahadzovala všetky uplinky
    if (line.includes("-")) {
      const [from, to] = line.split("-").map(h => parseInt(h, 16));
      if (from > to) { setMsg(I18N[curLang].msgBadRange + line, true); return; }
    }
  }
  fWl.replace(lines.join("\n") + (lines.length ? "\n" : ""))
    .then(() => setMsg(I18N[curLang].msgSaveOk)).catch(e => setMsg(I18N[curLang].msgErr + e.message, true));
});
