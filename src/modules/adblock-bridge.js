// AdBlock (lado de la extensión). El bloqueador en sí (src/adblock/) se registra desde background.js
// en el mundo MAIN de la página. Aquí solo se cuentan las pausas publicitarias que detecta: avisa con
// window.postMessage al empezar y al terminar cada una (misma página, sin red).
(() => {
  "use strict";
  const TP = (globalThis.TwitchPro = globalThis.TwitchPro || {});
  let running = false;
  const SAME_BREAK_MS = 45000;   // si el bloqueo se corta y vuelve enseguida, es la misma pausa
  let inBreak = false;
  let endedAt = -Infinity;

  function onMessage(e) {
    if (e.source !== window || e.origin !== location.origin || e.data?.type !== "adState") return;
    const blocking = e.data.value === true;
    if (blocking === inBreak) return;
    inBreak = blocking;
    if (!blocking) { endedAt = Date.now(); return; }
    if (Date.now() - endedAt < SAME_BREAK_MS) return;
    if (!TP.alive()) return TP.shutdown?.();
    TP.bump("adBreaks");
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
      inBreak = false;
      window.removeEventListener("message", onMessage);
    },
  };
})();
