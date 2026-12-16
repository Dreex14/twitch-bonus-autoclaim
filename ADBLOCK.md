# Bloqueador de anuncios — cómo funciona, límites y mantenimiento

## Qué es
Un módulo independiente (`src/adblock/vaft.js`) derivado de **vaft** de
[TwitchAdSolutions](https://github.com/ryanbr/TwitchAdSolutions) (MIT). Se registra desde `background.js` como
content script en el mundo `MAIN` de `www.twitch.tv` en `document_start`, para enganchar el `Worker` del
reproductor antes de que arranque. Con el interruptor apagado **no se registra** y no se ejecuta nada.

Qué hace, a grandes rasgos: cuando la lista de reproducción de Twitch marca un anuncio, el módulo pide a Twitch
la misma emisión con otros «tipos de reproductor» (`site`, `popout`, `mobile_web`…) y, si alguno llega limpio, el
reproductor lo usa durante la pausa. Si ninguno llega limpio, retira los segmentos de anuncio y, como último
recurso, recarga el reproductor. Después restaura la calidad que tenías.

## Por qué vaft y no otro
Investigado el 2026-12-16:

| Solución | Estado | Licencia | Decisión |
|----------|--------|----------|----------|
| `pixeltris/TwitchAdSolutions` | **Archivado** (último cambio 2026-03) | MIT | Origen; ya no se mantiene. |
| `ryanbr/TwitchAdSolutions` | Commits a diario, 13 incidencias abiertas | MIT | **Elegido** (vaft 68.5.141). |
| `Helli24/TwitchAdSolutions` | Activo, 3 incidencias | MIT | Descartado: incluye comprobación de actualizaciones contra `raw.githubusercontent.com`; mismo núcleo. |
| `xBandaku/TwitchAdSolutions` | Activo | MIT | Descartado: base vaft más antigua (68.5.57) y panel de ajustes extra. |
| `cleanlock/VideoAdBlockForTwitch` | Activo | GPL-3.0 | Descartado: GPL-3.0 (incompatible con reutilizarlo bajo MIT) y, según sus commits, incluye un componente de servidor que no se ha auditado. |
| `video-swap-new` | Activo | MIT | Descartado: el propio README lo desaconseja frente a vaft. |
| TTV LOL PRO y similares | — | — | Descartado: **redirigen el vídeo por proxies de terceros**, lo que el proyecto prohíbe. |

Se auditó el código elegido: los únicos dominios a los que apunta son `gql.twitch.tv` y `usher.ttvnw.net` (y las
URL de lista de reproducción de Twitch); no hay `sendBeacon`, `importScripts` externos ni analíticas. Los parches
de endurecimiento están en [`src/adblock/PATCHES.md`](src/adblock/PATCHES.md).

## Peticiones adicionales que hace (todas a Twitch)
Son además de las que ya hace Twitch por su cuenta, y solo durante una pausa publicitaria:

1. **`https://gql.twitch.tv/gql`** — `PlaybackAccessToken` para la misma emisión con otro `playerType`/plataforma.
   Contiene: el nombre del canal, el `playerType`, el `Client-ID` público de la web de Twitch, `X-Device-Id` y, si
   las hay, las cabeceras `Authorization`/`Client-Integrity`/`Client-Session-Id` **copiadas de las peticiones que
   Twitch ya envía**. Con `BackupTokensSignedOut` (activo por defecto) los tokens de respaldo se piden sin tu
   sesión. Necesaria para conseguir un flujo alternativo sin anuncios.
2. **`https://usher.ttvnw.net/…`** — la lista maestra `.m3u8` con ese token. Necesaria para obtener el flujo.
3. **Listas `.m3u8` de medios (`*.ttvnw.net`)** — para comprobar si el flujo de respaldo está limpio.
4. **Un segmento de anuncio (`*.ttvnw.net`)** por lista, en pre-rolls, para que Twitch lo vea «descargado».

Nada va a servidores del proyecto ni de terceros. Los parches P2–P4 lo hacen cumplir por código.

## Límites conocidos (sin promesas infalibles)
- **Es una carrera con Twitch.** Funciona hoy, puede dejar de funcionar mañana sin que cambie nada en la extensión.
- Aun funcionando, pueden colarse anuncios o pausas breves (pantalla en negro, círculo de carga, bajada
  temporal de calidad o recarga del reproductor); el repositorio original lo documenta en sus incidencias.
- Activar o desactivar el bloqueador solo se aplica **al recargar la pestaña** (debe engancharse antes de que
  exista el reproductor). El resto de interruptores se aplican al instante.
- El contador «Pausas detectadas» cuenta las pausas que el bloqueador **detectó y gestionó**; no demuestra que no
  llegara ningún anuncio a verse. Por eso no se llama «evitadas».
- Solo `www.twitch.tv`. No cubre reproductores incrustados en otras webs, ni `m.twitch.tv`.
- Anuncios del lado del cliente en repeticiones (VOD) o en la web de otros: fuera de alcance.
- Si falla el método, el diseño original prioriza que el directo siga: retira segmentos o recarga el reproductor.

## Cómo actualizarlo si Twitch cambia sus anuncios
1. Mira si hay una versión nueva en <https://github.com/ryanbr/TwitchAdSolutions/blob/master/vaft/vaft.user.js>
   (y sus incidencias). **Lee el cambio antes de usarlo**: se ejecuta dentro de la página de Twitch.
2. Sustituye `tools/upstream/vaft.upstream.user.js` por la nueva versión.
3. `node tools/update-vaft.mjs` — si un parche no encuentra su anclaje, ajústalo en el script.
4. Recarga la extensión en `chrome://extensions` y prueba en un directo. Actualiza la versión citada en
   `src/adblock/PATCHES.md`, `THIRD_PARTY_NOTICES.md` y `CHANGELOG.md`.

El resto de la extensión no se toca.
