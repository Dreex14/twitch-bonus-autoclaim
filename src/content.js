// Orquestador: arranca y detiene cada módulo según los ajustes, sin recargar la página.
(() => {
  "use strict";
  const TP = (globalThis.TwitchPro = globalThis.TwitchPro || {});
  if (TP.booted) return;     // evita doble ejecución si el script se inyecta dos veces
  TP.booted = true;

  // clave de ajuste -> módulo
  const MODULES = {
    enabled: () => TP.autoclaim,
    adblockEnabled: () => TP.adblockBridge,
    viewersEnabled: () => TP.viewers,
  };
  let unwatch = null;

  function apply(values) {
    for (const [key, getModule] of Object.entries(MODULES)) {
      if (!(key in values)) continue;
      const mod = getModule();
      if (values[key]) mod.start(); else mod.stop();
    }
    if ("hideNotices" in values) TP.adblockBridge.setHideNotices(values.hideNotices);
  }

  // Si la extensión se recarga, este script queda huérfano: se detiene todo.
  TP.shutdown = () => {
    unwatch?.(); unwatch = null;
    for (const getModule of Object.values(MODULES)) getModule().stop();
    TP.adblockBridge.setHideNotices(false);
    console.debug("[Twitch Pro] Extensión recargada; este script se detiene (la nueva instancia toma el relevo).");
  };

  TP.get().then((values) => {
    apply(values);
    unwatch = TP.watch(apply);
  });
})();
