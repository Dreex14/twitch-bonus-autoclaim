// Compila src/adblock/purple.js desde el código fuente de Purple AdBlock (Apache-2.0), legible y sin minificar.
// Solo hace falta para actualizar el bloqueador; la extensión no necesita compilarse para usarse.
//
//   1. git clone https://github.com/arthurbolsoni/Purple-adblock  (fuera de este repositorio)
//   2. Revisa los cambios: es código que se ejecuta dentro de la página de Twitch.
//   3. En una carpeta temporal:  npm install --ignore-scripts esbuild m3u8-parser@7.1.0
//   4. node tools/update-adblock.mjs <carpeta de Purple> <carpeta temporal con node_modules>
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [purple, deps] = process.argv.slice(2).map((p) => resolve(p));
if (!purple || !deps) throw new Error("Uso: node tools/update-adblock.mjs <Purple-adblock> <carpeta con node_modules>");
const esbuild = createRequire(join(deps, "x.js"))("esbuild");
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "adblock");
const version = JSON.parse(readFileSync(join(purple, "package.json"), "utf8")).version;
const commit = execFileSync("git", ["-C", purple, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();

const common = {
  absWorkingDir: purple, // rutas relativas a Purple en los comentarios, nunca las de este equipo
  bundle: true, write: false, format: "iife", target: "chrome111", charset: "utf8", legalComments: "inline",
  define: { global: "self" }, nodePaths: [join(deps, "node_modules")],
  tsconfigRaw: { compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false } },
};
// 1) el código que va dentro del Worker del reproductor; 2) la página, que lo lleva como texto
const worker = (await esbuild.build({ ...common, entryPoints: [join(purple, "serviceWorker/src/app.worker.ts")] })).outputFiles[0].text;
const page = (await esbuild.build({
  ...common,
  entryPoints: [join(purple, "serviceWorker/src/index.ts")],
  plugins: [{
    name: "worker-como-texto",
    setup(b) {
      b.onResolve({ filter: /app\.worker\.js\?raw$/ }, () => ({ path: "worker", namespace: "raw" }));
      b.onLoad({ filter: /.*/, namespace: "raw" }, () => ({ contents: worker, loader: "text" }));
    },
  }],
})).outputFiles[0].text;

const banner = `/*! Purple AdBlock ${version} — https://github.com/arthurbolsoni/Purple-adblock (commit ${commit})
 * Copyright 2021-present Arthur Bolsoni. Apache License 2.0: ver LICENSE-Purple, NOTICE-Purple y THIRD-PARTY-Purple.md.
 * Incluye m3u8-parser (Brightcove, Apache-2.0) y código MIT de TwitchAdSolutions y otros, citados en THIRD-PARTY-Purple.md.
 * Compilado sin cambios en su código por tools/update-adblock.mjs. NO editar a mano.
 */
`;
const code = banner + page.replace(/\/\/ (?:\.\.\/)+[^\n\\]*?node_modules\//g, "// node_modules/");
if (/\/\/ (?:\.\.\/|[A-Za-z]:[\\/])|AppData|[\\/]Users[\\/]/.test(code)) throw new Error("El resultado contiene rutas locales: revísalo antes de publicarlo");
writeFileSync(join(out, "purple.js"), code);
for (const [from, to] of [["LICENSE", "LICENSE-Purple"], ["NOTICE", "NOTICE-Purple"], ["THIRD-PARTY-NOTICES.md", "THIRD-PARTY-Purple.md"]]) copyFileSync(join(purple, from), join(out, to));
console.log(`purple.js ${version} generado (${Math.round(code.length / 1024)} KB)`);
