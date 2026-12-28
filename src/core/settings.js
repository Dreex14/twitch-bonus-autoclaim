// Configuración y almacenamiento (chrome.storage.local, solo en este equipo).
// Se carga en el content script, el popup y el service worker.
// Claves existentes de la 1.x que se conservan tal cual: enabled, claims, lastClaim.
(() => {
  "use strict";
  const g = globalThis;
  const TP = (g.TwitchPro = g.TwitchPro || {});

  TP.DEFAULTS = Object.freeze({
    enabled: true,          // reclamación automática de puntos (nombre original de la 1.x)
    adblockEnabled: true,   // bloqueador de anuncios
    viewersEnabled: true,   // espectadores en modo teatro
    vodEmotes: false,       // emotes de 7TV en VODs (consulta a 7TV: desactivado hasta que el usuario lo pida)
    claims: 0,              // cofres reclamados
    lastClaim: null,        // marca de tiempo del último cofre
    adBreaks: 0,            // pausas publicitarias detectadas por el bloqueador
  });

  // Tras recargar/actualizar la extensión, los scripts viejos quedan huérfanos.
  TP.alive = () => {
    try { return !!chrome.runtime?.id; } catch { return false; }
  };

  TP.get = () => chrome.storage.local.get(TP.DEFAULTS);
  TP.set = (obj) => chrome.storage.local.set(obj);

  // Avisa con { clave: nuevoValor } solo de las claves que cambian. Devuelve la función para dejar de escuchar.
  TP.watch = (fn) => {
    const listener = (changes, area) => {
      if (area !== "local") return;
      const out = {};
      for (const k of Object.keys(changes)) if (k in TP.DEFAULTS) out[k] = changes[k].newValue;
      if (Object.keys(out).length) fn(out);
    };
    chrome.storage.onChanged.addListener(listener);
    return () => { try { chrome.storage.onChanged.removeListener(listener); } catch { /* huérfano */ } };
  };

  // Suma 1 a un contador. navigator.locks serializa entre pestañas de Twitch
  // para que dos reclamaciones simultáneas no se pisen.
  TP.bump = (key, extra = {}) => {
    const run = async () => {
      const cur = await chrome.storage.local.get({ [key]: 0 });
      await chrome.storage.local.set({ [key]: (Number(cur[key]) || 0) + 1, ...extra });
    };
    const p = g.navigator?.locks ? g.navigator.locks.request("twitchpro-counter", run) : run();
    return p.catch(() => {});
  };
})();
