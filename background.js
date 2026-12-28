// Service worker de Twitch Pro. Sin red ni datos: solo
//  1) registra/retira el bloqueador de anuncios según el ajuste,
//  2) al instalar/actualizar, inyecta los content scripts en pestañas de Twitch ya abiertas.
importScripts("src/core/settings.js");

const TP = globalThis.TwitchPro;
const AD_SCRIPT_ID = "twitchpro-adblock";
const TWITCH_MATCH = "https://www.twitch.tv/*";

// El bloqueador debe estar en la página antes de que Twitch cree su reproductor, así que se
// registra como content script del mundo MAIN en document_start. Con el ajuste apagado no se registra
// y, por tanto, no se ejecuta nada de él.
async function reconcileAdblock({ force = false } = {}) {
  const { adblockEnabled } = await TP.get();
  const registered = await chrome.scripting.getRegisteredContentScripts({ ids: [AD_SCRIPT_ID] });
  if (registered.length && (!adblockEnabled || force)) {
    await chrome.scripting.unregisterContentScripts({ ids: [AD_SCRIPT_ID] });
  }
  if (adblockEnabled && (force || !registered.length)) {
    await chrome.scripting.registerContentScripts([{
      id: AD_SCRIPT_ID,
      js: ["src/adblock/purple.js", "src/adblock/config.js"],
      matches: [TWITCH_MATCH],
      runAt: "document_start",
      world: "MAIN",
      allFrames: false,
      persistAcrossSessions: true,
    }]);
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  await reconcileAdblock({ force: true }).catch((e) => console.error("[Twitch Pro] adblock:", e));

  // Chrome no inyecta los content scripts en pestañas ya abiertas al instalar/actualizar.
  const cs = chrome.runtime.getManifest().content_scripts[0];
  const tabs = await chrome.tabs.query({ url: TWITCH_MATCH });
  for (const tab of tabs) {
    chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: cs.css }).catch(() => {});
    chrome.scripting.executeScript({ target: { tabId: tab.id }, files: cs.js }).catch(() => {}); // pestaña descartada: se inyectará al recargarla
  }
});

chrome.runtime.onStartup.addListener(() => reconcileAdblock().catch(() => {}));

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.adblockEnabled) reconcileAdblock().catch(() => {});
});
