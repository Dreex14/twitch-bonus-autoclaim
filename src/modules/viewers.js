// Espectadores en modo teatro — superpone sobre el reproductor el contador que Twitch
// ya tiene en el DOM (sin peticiones de red). Solo existe mientras dura el modo teatro.
(() => {
  "use strict";
  const TP = (globalThis.TwitchPro = globalThis.TwitchPro || {});

  const PLAYER_SEL = ".persistent-player";
  const THEATRE_CLASS = "persistent-player--theatre";
  const SOURCE_SEL = '[data-a-target="animated-channel-viewers-count"]';
  const HOST_SEL = ".video-player";
  const OVERLAY_ID = "twitchpro-viewers";

  let running = false;
  let unsubscribe = null;
  let overlay = null, numEl = null, iconSlot = null;
  let srcObserver = null;
  let bound = null;        // { src, channel } del contador original al que estamos enlazados
  let stale = null;        // contador del canal anterior: se ignora hasta que cambie

  const channelOf = () => location.pathname.split("/")[1] || "";

  function ensureOverlay(host, src) {
    overlay = document.getElementById(OVERLAY_ID);          // evita duplicados al entrar/salir repetidamente
    if (overlay && overlay.parentElement !== host) { overlay.remove(); overlay = null; }
    if (overlay) { numEl = overlay.querySelector(".tp-num"); iconSlot = overlay.querySelector(".tp-icon"); return; }

    overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    overlay.setAttribute("aria-hidden", "true");            // Twitch ya expone el dato a lectores de pantalla
    iconSlot = document.createElement("span");
    iconSlot.className = "tp-icon";
    numEl = document.createElement("span");
    numEl.className = "tp-num";
    overlay.append(iconSlot, numEl);

    // Icono y color originales de Twitch (se clonan del DOM; nada se descarga)
    const svg = src.parentElement?.querySelector("svg");
    if (svg) {
      const clone = svg.cloneNode(true);
      const path = svg.querySelector("path");
      const fill = path && getComputedStyle(path).fill;
      if (fill) clone.querySelectorAll("path").forEach((p) => { p.style.fill = fill; });
      clone.setAttribute("width", "16");
      clone.setAttribute("height", "16");
      iconSlot.append(clone);
    }
    numEl.style.color = getComputedStyle(src).color;
    host.append(overlay);
  }

  function removeOverlay() {
    document.getElementById(OVERLAY_ID)?.remove();
    overlay = numEl = iconSlot = null;
  }

  function unbind() {
    srcObserver?.disconnect();
    srcObserver = null;
    bound = null;
  }

  function hide() {
    if (overlay) overlay.hidden = true;
  }

  function copyNumber() {
    if (!bound || !numEl) return;
    if (bound.channel !== channelOf()) return hide();   // navegación en curso: dato del canal anterior
    const text = bound.src.textContent.trim();
    if (!text) return hide();
    numEl.textContent = text;       // mismo formato e idioma que el original
    overlay.hidden = false;
  }

  function sync() {
    if (!running) return;
    const player = document.querySelector(PLAYER_SEL);
    const inTheatre = !!player && player.classList.contains(THEATRE_CLASS);
    const host = inTheatre ? document.querySelector(HOST_SEL) : null;
    const src = inTheatre ? document.querySelector(SOURCE_SEL) : null;

    // Fuera del modo teatro, o sin contador original (directo terminado, sin cargar…): nada que mostrar.
    if (!host || !src) { unbind(); removeOverlay(); stale = null; return; }

    const channel = channelOf();
    if (bound && bound.channel !== channel) {
      // Cambio de canal: Twitch puede tardar un instante en sustituir el contador antiguo.
      stale = { src: bound.src, text: bound.src.textContent };
      unbind();
      removeOverlay();
    }
    if (stale) {
      // No se muestra nada hasta que el contador sea otro nodo o su valor cambie.
      if (src === stale.src && src.textContent === stale.text) return;
      stale = null;
    }
    if (bound && bound.src === src && overlay?.isConnected) return copyNumber();   // ya enlazado: solo refresca/restaura

    unbind();
    bound = { src, channel };
    ensureOverlay(host, src);
    srcObserver = new MutationObserver(copyNumber);   // sigue las actualizaciones de Twitch
    srcObserver.observe(src, { characterData: true, childList: true, subtree: true });
    copyNumber();
  }

  TP.viewers = {
    get running() { return running; },
    start() {
      if (running) return;
      running = true;
      unsubscribe = TP.dom.subscribe(sync);
      // La navegación interna de Twitch cambia la URL antes que el DOM: oculta al instante el dato antiguo.
      window.navigation?.addEventListener("navigate", hide);
      sync();
    },
    stop() {
      if (!running) return;
      running = false;
      unsubscribe?.(); unsubscribe = null;
      window.navigation?.removeEventListener("navigate", hide);
      unbind();
      removeOverlay();
      stale = null;
    },
  };
})();
