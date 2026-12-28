// Emotes de 7TV en el chat de los VODs. Usa la API pública de 7TV; no incluye código suyo.
// Solo trabaja en páginas de VOD: en directos y en el resto de Twitch no pide ni cambia nada.
// Peticiones (sin cookies ni referencia a la página; nada se guarda en disco):
//   gql.twitch.tv  → de qué canal es el VOD
//   7tv.io         → emotes globales y del canal
//   cdn.7tv.app    → imágenes
(() => {
  "use strict";
  const TP = (globalThis.TwitchPro = globalThis.TwitchPro || {});

  const VOD_RE = /^\/(?:videos|[^/]+\/v(?:ideo)?)\/(\d+)/;
  const TEXT_SEL = ".video-chat__message .text-fragment";
  const RENDERED = "twitchpro-7tv";              // nuestro mensaje con emotes
  const HIDDEN = "data-twitchpro-7tv";           // marca el texto original ocultado
  const CLIENT_ID = "kimne78kx3ncx6brgo4mv6wki5h1ko"; // identificador público de la web de Twitch
  const ID_RE = /^[0-9A-Za-z]{20,30}$/;
  const ZERO_WIDTH = 1;                          // emote que se dibuja encima del anterior
  const RETRY_MS = 60000;

  let running = false;
  let unsubscribe = null;
  let globals = null;                            // emotes globales, una vez por pestaña
  let current = null;                            // { vod, emotes, failedAt } del VOD abierto

  const request = async (url, init = {}) => {
    const r = await fetch(url, { ...init, credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(15000) });
    if (r.status === 404) return null;           // canal sin cuenta de 7TV
    if (!r.ok) throw new Error(`${new URL(url).hostname}: ${r.status}`);
    return r.json();
  };

  function toMap(set) {
    const map = new Map();
    for (const e of Array.isArray(set?.emotes) ? set.emotes : []) {
      if (typeof e?.name === "string" && ID_RE.test(e.id)) map.set(e.name, { id: e.id, over: (e.flags & ZERO_WIDTH) !== 0 });
    }
    return map;
  }

  async function channelEmotes(vod) {
    const answer = await request("https://gql.twitch.tv/gql", {
      method: "POST",
      headers: { "Client-ID": CLIENT_ID },
      body: JSON.stringify({ query: "query($id:ID!){video(id:$id){owner{id}}}", variables: { id: vod } }),
    });
    const owner = answer?.data?.video?.owner?.id;
    if (!/^\d+$/.test(owner ?? "")) return new Map();
    return toMap((await request(`https://7tv.io/v3/users/twitch/${owner}`))?.emote_set);
  }

  async function load(state) {
    const [all, own] = await Promise.allSettled([
      globals ?? request("https://7tv.io/v3/emote-sets/global").then(toMap),
      channelEmotes(state.vod),
    ]);
    if (all.status === "fulfilled") globals = all.value;
    if (all.status === "rejected" || own.status === "rejected") {
      state.failedAt = Date.now();
      console.debug("[Twitch Pro · 7TV]", all.reason ?? own.reason);
    }
    // los del canal tienen prioridad sobre los globales
    state.emotes = new Map([...(globals ?? []), ...(own.value ?? [])]);
    if (running && state === current) render();
  }

  function image(name, emote) {
    const img = document.createElement("img");
    const base = `https://cdn.7tv.app/emote/${emote.id}`;
    img.referrerPolicy = "no-referrer";
    img.loading = "lazy";
    img.alt = img.title = name;
    img.srcset = `${base}/1x.webp 1x, ${base}/2x.webp 2x`;
    img.src = `${base}/1x.webp`;
    return img;
  }

  // Devuelve el mensaje con emotes, o null si no contiene ninguno.
  function build(text, emotes) {
    const out = document.createElement("span");
    out.className = RENDERED;
    let found = false;
    let stack = null;                            // último emote, para los que van encima
    for (const part of text.split(/(\s+)/)) {
      if (!part) continue;
      const emote = emotes.get(part);
      if (!emote) {
        if (part.trim()) stack = null;
        out.append(part);
        continue;
      }
      found = true;
      if (!(emote.over && stack)) {
        stack = document.createElement("span");
        stack.className = `${RENDERED}-emote`;
        out.append(stack);
      }
      stack.append(image(part, emote));
    }
    return found ? out : null;
  }

  const restore = (el) => {
    if (el.nextElementSibling?.classList.contains(RENDERED)) el.nextElementSibling.remove();
    el.removeAttribute(HIDDEN);
  };

  function render() {
    for (const el of document.querySelectorAll(TEXT_SEL)) {
      const text = el.textContent;
      if (el.twitchProText === text && el.twitchProFrom === current.emotes) continue;
      restore(el);
      el.twitchProText = text;
      el.twitchProFrom = current.emotes;
      const rich = build(text, current.emotes);
      if (!rich) continue;
      el.after(rich);
      el.setAttribute(HIDDEN, "");               // se oculta por CSS; el nodo de Twitch no se modifica
    }
  }

  function sync() {
    if (!running) return;
    const vod = VOD_RE.exec(location.pathname)?.[1];
    if (!vod) { current = null; return; }
    if (!document.querySelector(TEXT_SEL)) return; // VOD sin chat visible: no se pide nada
    const retry = current?.failedAt && Date.now() - current.failedAt > RETRY_MS;
    if (current?.vod !== vod || retry) {
      current = { vod, emotes: current?.vod === vod ? current.emotes : null, failedAt: 0 };
      load(current);
    }
    if (current.emotes) render();
  }

  TP.vodEmotes = {
    get running() { return running; },
    start() {
      if (running) return;
      running = true;
      unsubscribe = TP.dom.subscribe(sync);
      sync();
    },
    stop() {
      if (!running) return;
      running = false;
      unsubscribe?.(); unsubscribe = null;
      current = null;
      for (const el of document.querySelectorAll(`[${HIDDEN}]`)) restore(el);
      for (const el of document.querySelectorAll(TEXT_SEL)) delete el.twitchProText;
    },
  };
})();
