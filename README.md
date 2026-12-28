<p align="center">
  <img src="icons/icon128.png" width="96" alt="Twitch Pro icon">
</p>

<h1 align="center">Twitch Pro</h1>

<p align="center"><b>Less noise. More Twitch.</b></p>

<p align="center">
  Lightweight, private Chromium extension (Manifest V3) for Twitch: auto-claims channel points, blocks ads and shows the viewer count in theatre mode.
</p>

<p align="center">
  <img src="docs/screenshot-en.png" width="264" alt="Twitch Pro popup">
</p>

> Evolution of *Twitch Bonus Autoclaim* (v1.x) — same project, same history, same stored data.

## Features
Each one can be switched on/off independently from the popup.
- **Auto-claim points** — clicks the channel points chest for you (random 0.8–2.5 s delay). Works in background tabs.
- **Ad blocker** — module based on [Purple AdBlock](https://github.com/arthurbolsoni/Purple-adblock), see [ADBLOCK.md](ADBLOCK.md). **No proxies, VPN or third-party servers.** Not infallible: Twitch changes its ads often.
- **Viewers in theatre mode** — the viewer count Twitch already has on the page, overlaid at the top-right of the player; hidden outside theatre mode or if the original is not available.
- **7TV emotes in VODs** (off by default) — channel and global [7TV](https://7tv.app) emotes in VOD chat. Contacts 7TV while enabled; does nothing on live streams.
- Counters for claimed chests and ad breaks detected, all stored locally. English / Spanish UI.
- No dependencies, frameworks or build step.

## Privacy
No telemetry, analytics, remote code or own servers. Permissions: `storage`, `scripting` and `https://www.twitch.tv/*` only. Channel history is not stored.
**Heads-up:** the ad blocker makes extra requests, **only to Twitch** (`gql.twitch.tv`, `usher.ttvnw.net`, Twitch video servers), when opening a channel and during ad breaks. The optional 7TV emotes contact `7tv.io` and `cdn.7tv.app`. Details in [PRIVACY.md](PRIVACY.md) and [ADBLOCK.md](ADBLOCK.md).

## Install
1. Download or clone this repository and keep the folder somewhere permanent (Chrome derives the extension ID from its path).
2. Open `chrome://extensions` (or `brave://extensions`, Edge, Opera…).
3. Enable **Developer mode** → **Load unpacked** → select the folder.
4. Reload your open Twitch tabs once so the ad blocker can hook the player.

Updating from 1.x: replace the files **in the same folder** and reload the extension; your counters and settings are kept.
Memory Saver may discard Twitch tabs; add `twitch.tv` to the always-active list.

## Known limitations
See [ADBLOCK.md](ADBLOCK.md#límites-conocidos-sin-promesas-infalibles) (Spanish): no ad blocking is guaranteed, turning the blocker on/off needs a tab reload, don't run two Twitch ad blockers at once, only `www.twitch.tv`.

## Credits and license
[MIT](LICENSE) © 2026 Dreex. The ad blocker is Purple AdBlock (Apache-2.0) — see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Changes: [CHANGELOG.md](CHANGELOG.md).

## Disclaimer
Not affiliated with or endorsed by Twitch. Blocking ads or requesting alternative streams may go against Twitch's terms of service. The author is not responsible for how the extension is used or for any consequences on your Twitch account. Use it at your own risk.

Made by **Dreex**.

---

<details>
<summary>🇪🇸 Español</summary>

<p align="center">
  <img src="docs/screenshot-es.png" width="264" alt="Ventana de Twitch Pro">
</p>

**Less noise. More Twitch.** Extensión ligera y privada para navegadores Chromium (Manifest V3): reclama puntos de canal, bloquea anuncios y muestra los espectadores en modo teatro.

> Evolución de *Twitch Bonus Autoclaim* (1.x): mismo proyecto, mismo historial, mismos datos guardados.

### Características
Cada una se activa o desactiva por separado desde el popup.
- **Reclamar puntos** — pulsa el cofre de puntos de canal por ti (espera aleatoria de 0,8–2,5 s). Funciona en pestañas en segundo plano.
- **Bloqueador de anuncios** — módulo basado en [Purple AdBlock](https://github.com/arthurbolsoni/Purple-adblock); ver [ADBLOCK.md](ADBLOCK.md). **Sin proxies, VPN ni servidores de terceros.** No es infalible: Twitch cambia sus anuncios con frecuencia.
- **Espectadores en modo teatro** — el contador que Twitch ya tiene en la página, superpuesto arriba a la derecha del reproductor; se oculta fuera del modo teatro o si el original no está disponible.
- **Emotes de 7TV en VODs** (desactivado por defecto) — emotes globales y del canal de [7TV](https://7tv.app) en el chat de los VODs. Consulta a 7TV mientras está activado; en directos no hace nada.
- Contadores de cofres reclamados y de pausas publicitarias detectadas, guardados en local. Interfaz en español / inglés.
- Sin dependencias, frameworks ni paso de compilación.

### Privacidad
Sin telemetría, analíticas, código remoto ni servidores propios. Permisos: `storage`, `scripting` y solo `https://www.twitch.tv/*`. No se guarda el historial de canales.
**Ojo:** el bloqueador hace peticiones adicionales, **solo a Twitch** (`gql.twitch.tv`, `usher.ttvnw.net`, servidores de vídeo de Twitch), al abrir un canal y durante las pausas publicitarias. Los emotes de 7TV, opcionales, consultan `7tv.io` y `cdn.7tv.app`. Detalle en [PRIVACY.md](PRIVACY.md) y [ADBLOCK.md](ADBLOCK.md).

### Instalación
1. Descarga o clona este repositorio y deja la carpeta en un sitio fijo (Chrome deriva el ID de la extensión de su ruta).
2. Abre `chrome://extensions` (o `brave://extensions`, Edge, Opera…).
3. Activa el **Modo de desarrollador** → **Cargar descomprimida** → elige la carpeta.
4. Recarga una vez las pestañas de Twitch abiertas para que el bloqueador pueda enganchar el reproductor.

Actualizar desde la 1.x: sustituye los archivos **en la misma carpeta** y recarga la extensión; se conservan contadores y ajustes.
El Ahorro de memoria puede descartar pestañas de Twitch; añade `twitch.tv` a la lista de sitios siempre activos.

### Limitaciones conocidas
Ver [ADBLOCK.md](ADBLOCK.md#límites-conocidos-sin-promesas-infalibles): no se garantiza el bloqueo, activar/desactivar el bloqueador requiere recargar la pestaña, no uses dos bloqueadores de Twitch a la vez, solo `www.twitch.tv`.

### Créditos y licencia
[MIT](LICENSE) © 2026 Dreex. El bloqueador es Purple AdBlock (Apache-2.0): ver [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Cambios: [CHANGELOG.md](CHANGELOG.md).

### Aviso
Este proyecto no está afiliado ni respaldado por Twitch. Bloquear anuncios o pedir flujos alternativos puede ir contra las condiciones de uso de Twitch. El autor no se hace responsable del uso que se haga de la extensión ni de las consecuencias en tu cuenta de Twitch. Úsala bajo tu propia responsabilidad.

Hecho por **Dreex**.

</details>
