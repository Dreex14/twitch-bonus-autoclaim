// Un único MutationObserver compartido por todos los módulos, con retardo
// para agrupar ráfagas de cambios. Solo está conectado mientras haya suscriptores.
(() => {
  "use strict";
  const TP = (globalThis.TwitchPro = globalThis.TwitchPro || {});
  const THROTTLE_MS = 300;
  const subs = new Set();
  let observer = null;
  let timer = null;

  function flush() {
    timer = null;
    if (!TP.alive()) return TP.shutdown?.();
    for (const fn of [...subs]) {
      try { fn(); } catch (e) { console.debug("[Twitch Pro]", e); }
    }
  }

  function connect() {
    if (observer || !document.body) return;
    observer = new MutationObserver(() => { if (!timer) timer = setTimeout(flush, THROTTLE_MS); });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function disconnect() {
    observer?.disconnect();
    observer = null;
    clearTimeout(timer);
    timer = null;
  }

  TP.dom = {
    // Ejecuta fn (agrupado) cuando cambia el DOM. Devuelve la función para cancelar.
    subscribe(fn) {
      subs.add(fn);
      connect();
      return () => { subs.delete(fn); if (!subs.size) disconnect(); };
    },
  };
})();
