// Auto Claim — reclama el cofre de puntos de canal. Lógica de la 1.x conservada;
// ahora se puede arrancar/parar y comparte el observador del DOM.
(() => {
  "use strict";
  const TP = (globalThis.TwitchPro = globalThis.TwitchPro || {});

  const CHECK_INTERVAL_MS = 5000;   // comprobación de respaldo
  const MIN_DELAY_MS = 800;         // retardo aleatorio antes de pulsar
  const MAX_DELAY_MS = 2500;
  const CONFIRM_MS = 3000;          // margen para que Twitch retire el cofre tras pulsar
  const LOG = (...a) => console.debug("[Twitch Pro · Auto Claim]", ...a);

  // aria-label del botón en distintos idiomas de Twitch
  const LABEL_RE = /claim bonus|reclamar|bonificaci|bonus|récupérer|resgatar|abholen/i;

  let running = false;
  let pending = false;
  let unsubscribe = null;
  let intervalId = null;
  let delayId = null;

  function findBonusButton() {
    // 1) Icono característico del cofre
    const icon = document.querySelector(".claimable-bonus__icon");
    if (icon) {
      const btn = icon.closest("button");
      if (btn) return btn;
    }
    // 2) Botones dentro del resumen de puntos con aria-label de "reclamar"
    const summary = document.querySelector(
      '[data-test-selector="community-points-summary"], .community-points-summary'
    );
    if (summary) {
      for (const btn of summary.querySelectorAll("button[aria-label]")) {
        if (LABEL_RE.test(btn.getAttribute("aria-label"))) return btn;
      }
    }
    return null;
  }

  function tryClaim() {
    if (!running || pending) return;
    if (!TP.alive()) return TP.shutdown?.();
    if (!findBonusButton()) return;

    pending = true;
    const delay = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS);
    delayId = setTimeout(() => {
      delayId = null;
      if (!TP.alive()) return TP.shutdown?.();
      const again = findBonusButton();
      if (!again || !again.isConnected) { pending = false; return; }
      again.click();
      // Solo cuenta si el cofre desaparece de verdad; si sigue ahí, se reintenta sin sumar.
      delayId = setTimeout(() => {
        pending = false;
        delayId = null;
        if (!TP.alive()) return TP.shutdown?.();
        if (again.isConnected && findBonusButton() === again) return LOG("El cofre sigue ahí; se reintentará");
        LOG("Cofre reclamado");
        TP.bump("claims", { lastClaim: Date.now() });
      }, CONFIRM_MS);
    }, delay);
  }

  TP.autoclaim = {
    get running() { return running; },
    start() {
      if (running) return;
      running = true;
      unsubscribe = TP.dom.subscribe(tryClaim);                // reacciona en cuanto aparece el cofre
      intervalId = setInterval(tryClaim, CHECK_INTERVAL_MS);   // respaldo
      tryClaim();
      LOG("Activo");
    },
    stop() {
      if (!running) return;
      running = false;
      pending = false;
      unsubscribe?.(); unsubscribe = null;
      clearInterval(intervalId); intervalId = null;
      clearTimeout(delayId); delayId = null;
      LOG("Detenido");
    },
  };
})();
