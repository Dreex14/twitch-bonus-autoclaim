// Genera src/adblock/vaft.js a partir del original sin modificar
// (tools/upstream/vaft.upstream.user.js, de ryanbr/TwitchAdSolutions, MIT).
//
// Para actualizar el bloqueador cuando Twitch cambie sus anuncios:
//   1. Sustituye vaft.upstream.user.js por la última versión de
//      https://github.com/ryanbr/TwitchAdSolutions/blob/master/vaft/vaft.user.js
//      (léela antes: es código que se ejecuta en la página de Twitch).
//   2. Ejecuta:  node tools/update-vaft.mjs
//   3. Si algún parche falla, el script se detiene y dice cuál: ajústalo aquí.
//
// Solo hace dos cosas: quita la cabecera de userscript y aplica los parches
// listados abajo (documentados en src/adblock/PATCHES.md). Sin dependencias.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "adblock");
const src = readFileSync(join(dir, "..", "..", "tools", "upstream", "vaft.upstream.user.js"), "utf8");

// 1) Quitar la cabecera ==UserScript== (no aplica fuera de un gestor de userscripts).
const m = src.match(/\/\/ ==UserScript==[\s\S]*?\/\/ ==\/UserScript==\r?\n/);
if (!m) throw new Error("No se encontró la cabecera ==UserScript==");
const version = (m[0].match(/@version\s+(\S+)/) || [])[1] || "desconocida";
let body = src.replace(m[0], "");

// 2) Parches. Cada anchor debe aparecer exactamente una vez.
const patches = [
  {
    name: "P1 aviso de pausa publicitaria hacia la extensión (solo contador local)",
    anchor: "logAdBreakStall(!!e.data.hasAds);",
    replace:
      "logAdBreakStall(!!e.data.hasAds);\n" +
      "                            // [Twitch Pro] avisa a la extensión (mismo origen, sin red) de que empieza una pausa\n" +
      "                            if (e.data.hasAds) { try { window.postMessage({ twitchPro: 'adbreak', midroll: !!e.data.isMidroll }, location.origin); } catch (_e) {} }",
  },
  // --- Endurecimiento de privacidad: el original solo pide URLs que salen de las listas de
  // reproducción de Twitch, pero aquí se exige además que pertenezcan a dominios de Twitch.
  {
    name: "P2 listas de reproducción de respaldo: solo dominios de Twitch",
    anchor: "if (!url) { throw new Error(label + ': no URL to fetch'); }",
    replace:
      "if (!url) { throw new Error(label + ': no URL to fetch'); }\n" +
      "        // [Twitch Pro] solo dominios de Twitch\n" +
      "        if (!/^https:\\/\\/[a-z0-9.-]+\\.(ttvnw\\.net|twitch\\.tv|twitchcdn\\.net|jtvnw\\.net)\\//i.test(String(url))) { throw new Error(label + ': URL fuera de Twitch bloqueada'); }",
  },
  {
    name: "P3 segmento de anuncio: solo dominios de Twitch",
    anchor: "fetch(lines[i + 1]).then((response) => response.blob()).catch(() => {});",
    replace:
      "if (/^https:\\/\\/[a-z0-9.-]+\\.(ttvnw\\.net|twitch\\.tv|twitchcdn\\.net|jtvnw\\.net)\\//i.test(lines[i + 1])) { fetch(lines[i + 1]).then((response) => response.blob()).catch(() => {}); } // [Twitch Pro] solo dominios de Twitch",
  },
  {
    name: "P4 peticiones GQL del worker: solo gql.twitch.tv (lleva cabeceras de sesión)",
    anchor: "await window.realFetch(fetchRequest.url, {",
    replace:
      "await window.realFetch((/^https:\\/\\/gql\\.twitch\\.tv\\//.test(String(fetchRequest.url)) ? fetchRequest.url : (() => { throw new Error('[Twitch Pro] URL fuera de gql.twitch.tv bloqueada'); })()), {",
  },
  {
    name: "P5 balizas de anuncio (ad spoofing) imposibles de activar por localStorage",
    anchor: "if (lsDisableAdSpoofing === 'false') {",
    replace: "if (false && lsDisableAdSpoofing === 'false') { // [Twitch Pro] desactivado de forma permanente",
  },
];

for (const p of patches) {
  const n = body.split(p.anchor).length - 1;
  if (n !== 1) throw new Error(`Parche "${p.name}": el anclaje aparece ${n} veces (debe ser 1). Revisa el original.`);
  body = body.replace(p.anchor, () => p.replace);
}

const banner =
  `/*! Twitch Pro — módulo de bloqueo de anuncios.\n` +
  ` * Derivado de TwitchAdSolutions (vaft ${version}) — https://github.com/ryanbr/TwitchAdSolutions\n` +
  ` * Licencia MIT, © 2020-present TwitchAdSolutions Contributors (ver LICENSE-TwitchAdSolutions).\n` +
  ` * Línea original: pixeltris/TwitchAdSolutions y cleanlock/VideoAdBlockForTwitch.\n` +
  ` * Generado por tools/update-vaft.mjs: NO editar a mano, ver src/adblock/PATCHES.md.\n` +
  ` * Se ejecuta en el mundo MAIN de www.twitch.tv; solo hace peticiones a dominios de Twitch.\n` +
  ` */\n`;

writeFileSync(join(dir, "vaft.js"), banner + body);
console.log(`vaft.js generado desde la versión ${version} con ${patches.length} parche(s).`);
