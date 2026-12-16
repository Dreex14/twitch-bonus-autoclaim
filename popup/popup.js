const TP = globalThis.TwitchPro;
const $ = (id) => document.getElementById(id);
const TWITCH_URL = "https://www.twitch.tv/*";

// Textos según el idioma del navegador (_locales/en o _locales/es)
document.documentElement.lang = chrome.i18n.getUILanguage();
for (const el of document.querySelectorAll("[data-i18n]")) {
  el.textContent = chrome.i18n.getMessage(el.dataset.i18n);
}
$("version").textContent = "v" + chrome.runtime.getManifest().version;
$("adStat").title = chrome.i18n.getMessage("statAdBreaksHint");

const TOGGLES = ["enabled", "adblockEnabled", "viewersEnabled", "hideNotices"];
let adblockAtOpen = null;   // estado del bloqueador al abrir: si cambia, hay que recargar Twitch

function render(d) {
  for (const k of TOGGLES) $(k).checked = d[k];
  $("hideNotices").closest(".row").classList.toggle("off", !d.adblockEnabled);
  $("hideNotices").disabled = !d.adblockEnabled;
  $("claims").textContent = d.claims;
  $("adBreaks").textContent = d.adBreaks;
  if (adblockAtOpen === null) adblockAtOpen = d.adblockEnabled;
  $("reload").hidden = d.adblockEnabled === adblockAtOpen;
}

for (const k of TOGGLES) {
  $(k).addEventListener("change", (e) => TP.set({ [k]: e.target.checked }));   // se aplica sin recargar (salvo el bloqueador)
}

// El bloqueador debe engancharse antes de que Twitch cree el reproductor: activarlo o
// desactivarlo solo surte efecto al recargar. Solo se recarga si el usuario lo pide.
$("reloadBtn").addEventListener("click", async () => {
  const tabs = await chrome.tabs.query({ url: TWITCH_URL });
  for (const t of tabs) chrome.tabs.reload(t.id);
  adblockAtOpen = $("adblockEnabled").checked;
  $("reload").hidden = true;
});

$("reset").addEventListener("click", () => TP.set({ claims: 0, lastClaim: null, adBreaks: 0 }));

TP.get().then(render);
TP.watch(() => TP.get().then(render));
