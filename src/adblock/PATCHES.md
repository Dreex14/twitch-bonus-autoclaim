# Parches sobre TwitchAdSolutions (vaft)

`vaft.js` **no se edita a mano**: lo genera `node tools/update-vaft.mjs` a partir de
`tools/upstream/vaft.upstream.user.js` (copia sin modificar de la versión **68.5.141** de
[ryanbr/TwitchAdSolutions](https://github.com/ryanbr/TwitchAdSolutions/blob/master/vaft/vaft.user.js), MIT).
Commit auditado: `bae50610be611abb8dea549efe8cb423cf015ca2`.

El generador quita la cabecera `==UserScript==` y aplica estos parches. Cada anclaje debe aparecer
exactamente una vez; si Twitch Pro se actualiza con un original que ya no lo cumple, el script falla en
voz alta en vez de generar un archivo a medias.

| # | Qué hace | Por qué |
|---|----------|---------|
| P1 | Al empezar una pausa publicitaria, `window.postMessage({twitchPro:'adbreak'}, origin)` | Alimenta el contador local «Pausas detectadas». Sin red. |
| P2 | `fetchWithTimeout` rechaza URLs que no sean `*.ttvnw.net`, `*.twitch.tv`, `*.twitchcdn.net`, `*.jtvnw.net` | Las URL de las listas de reproducción de respaldo vienen de Twitch; se exige además el dominio. |
| P3 | La petición del segmento de anuncio solo se hace a esos mismos dominios | Igual que P2. |
| P4 | Las peticiones que el worker delega a la página solo pueden ir a `https://gql.twitch.tv/` | Esas peticiones llevan cabeceras de sesión (`Authorization`, `Client-Integrity`); nunca deben salir hacia otro host. |
| P5 | Las balizas «ad spoofing» (`notifyAdComplete`) quedan desactivadas de forma permanente | Están apagadas por defecto, pero se podían activar desde `localStorage`. Tocan URLs que vienen en la lista de reproducción. |

## Lo que **no** se ha incluido del repositorio original
- `twitch-brave-fix*`: reintenta peticiones con `GM_xmlHttpRequest` falsificando cabeceras (`Sec-Ch-Ua`) y ocultando
  `navigator.brave`. Requiere API de userscript y es suplantación de huella: no encaja con la política de Twitch Pro.
- Variantes `testing`, `video-swap-new`, `strip`, la UI de configuración y las herramientas de captura.
