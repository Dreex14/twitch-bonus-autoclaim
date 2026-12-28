# Bloqueador de anuncios — cómo funciona, límites y mantenimiento

## Qué es
Un módulo independiente: `src/adblock/purple.js`, compilado sin cambios desde el código fuente de
[Purple AdBlock](https://github.com/arthurbolsoni/Purple-adblock) 2.11.0 (Apache-2.0), más `src/adblock/config.js`
con los ajustes de Twitch Pro. `background.js` lo registra en el mundo `MAIN` de `www.twitch.tv` en `document_start`.
Con el interruptor apagado **no se registra** y no se ejecuta nada.

Twitch mete los anuncios dentro de la propia lista de vídeo. Cuando aparece uno, el módulo:
1. Pide a Twitch la misma emisión con otros tipos de reproductor y usa la primera copia sin anuncio.
2. Si todas lo llevan, reproduce la **grabación en curso del propio canal** (va unos segundos por detrás).
3. Si el canal no guarda sus directos, sustituye el anuncio por segmentos vacíos hasta que termina.
4. Al acabar la pausa, vuelve al directo.

## Por qué se cambió vaft (2.0.0) por Purple (2.1.0)
Pruebas del 2026-12-28 en Brave 159, sin sesión iniciada:

**Pausa simulada** de 30 s sobre Twitch real, con el anuncio en todas las copias del directo:

| Bloqueador | Resultado |
|------------|-----------|
| vaft 68.5.141 (Twitch Pro 2.0.0) | Congelado 26–29 s en 4 de 4 pruebas |
| vaft de ryanbr, versión más reciente | Congelado 25 s (1 prueba) |
| AdParry 1.2.4 | Sin parón, pero se ve el anuncio (1 prueba) |
| Purple 2.11.0 | Sin parón ni anuncio en 3 de 4; congelado 28 s en un canal sin grabación |

**Pausa real** (un canal, una sola muestra, los tres a la vez): sin bloqueador, 36 s de anuncio; con la 2.0.0, 38 s en
negro; con la 2.1.0, el directo arrancó en 4 s sin anuncio.

Otras opciones descartadas: AdParry y cleanlock/VideoAdBlockForTwitch (GPL-3.0, obligaría a cambiar la licencia del
proyecto), el fork de Helli24 (consulta actualizaciones en GitHub) y TTV LOL PRO (proxies de terceros).

## Peticiones adicionales que hace (todas a Twitch)
1. **`https://gql.twitch.tv/gql`** — permisos de reproducción (`PlaybackAccessToken`) de las copias de respaldo y consulta
   de si el canal está grabando. Contienen el nombre del canal, el `Client-ID` público de la web y las cabeceras de
   sesión que Twitch ya envía (`Authorization`, `Client-Integrity`, identificador de dispositivo).
2. **`https://usher.ttvnw.net/…`** — la lista maestra de cada copia.
3. **Listas y segmentos de vídeo** en los servidores que indica Twitch.

Parte de los permisos se pide al abrir un canal, antes de que haya anuncios. No hay telemetría, proxies ni código remoto.
El registro de diagnóstico de Purple y la conservación de sesiones por canal están **desactivados** en `config.js`.

## Límites conocidos (sin promesas infalibles)
- **Es una carrera con Twitch.** Puede dejar de funcionar sin que cambie nada en la extensión.
- Si todas las copias llevan anuncio y el canal no guarda sus directos, la imagen se detiene hasta que acaba la pausa.
- La calidad puede bajar unos segundos al empezar y al terminar una pausa.
- Abre muchas sesiones por pausa (unas 20 en las pruebas). Otros proyectos describen que Twitch sirve más anuncios a las
  conexiones que abren demasiadas; no se ha comprobado aquí.
- **No uses dos bloqueadores de Twitch a la vez.** En Brave, la lista «Experimental ad blocker» de `brave://adblock`
  activa uno propio: déjala desactivada.
- Activar o desactivar el bloqueador se aplica **al recargar la pestaña**.
- «Pausas detectadas» cuenta las pausas gestionadas; no demuestra que no se viera ningún anuncio.
- Solo `www.twitch.tv`.

## Cómo actualizarlo
1. Clona Purple AdBlock fuera de este repositorio y **revisa los cambios**: es código que se ejecuta en la página.
2. En una carpeta temporal: `npm install --ignore-scripts esbuild m3u8-parser@7.1.0`
3. `node tools/update-adblock.mjs <carpeta de Purple> <carpeta temporal>`
4. Recarga la extensión, pruébala en un directo y actualiza la versión citada aquí, en `THIRD_PARTY_NOTICES.md` y en
   `CHANGELOG.md`.
