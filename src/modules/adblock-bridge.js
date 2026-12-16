// AdBlock (lado de la extensión). El bloqueador en sí (src/adblock/vaft.js) se registra desde
// background.js en el mundo MAIN de la página. Aquí solo está lo que necesita permisos de extensión:
//  · contar las pausas publicitarias que el bloqueador detecta (aviso por window.postMessage, mismo origen),
//  · ocultar los avisos del bloqueador si el usuario lo pide.
(() => {
  "use strict";
  const TP = (globalThis.TwitchPro = globalThis.TwitchPro || {});
  const HIDE_CLASS = "twitchpro-hide-notices";
  let running = false;

  function onMessage(e) {
    if (e.source !== window || e.origin !== location.origin) return;
    const d = e.data;
    if (d && d.twitchPro === "adbreak") {
      if (!TP.alive()) return TP.shutdown?.();
      TP.bump("adBreaks");
    }
  }

  TP.adblockBridge = {
    get running() { return running; },
    start() {
      if (running) return;
      running = true;
      window.addEventListener("message", onMessage);
    },
    stop() {
      if (!running) return;
      running = false;
      window.removeEventListener("message", onMessage);
    },
    setHideNotices(hide) {
      document.documentElement.classList.toggle(HIDE_CLASS, !!hide);
    },
  };
})();
