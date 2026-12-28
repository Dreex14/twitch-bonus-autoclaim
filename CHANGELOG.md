# Changelog

## 2.2.0
- **Emotes de 7TV en el chat de los VODs** (opcional, desactivado por defecto): globales y del canal. No actúa en directos.
  Mientras está activado consulta a 7TV; ver [PRIVACY.md](PRIVACY.md).
- El popup y la descripción ya no dicen «solo local», porque esta opción usa un servicio externo.
- Permisos sin cambios.

## 2.1.0
- **Nuevo motor del bloqueador:** Purple AdBlock 2.11.0 (Apache-2.0) sustituye a vaft, que podía dejar el directo
  congelado casi 30 s cuando todas las copias llevaban anuncio. Comparativa y límites en [ADBLOCK.md](ADBLOCK.md).
- El módulo del bloqueador pasa de 490 KB a 284 KB y se compila desde código fuente legible.
- **Auto Claim:** el contador solo suma si el cofre desaparece tras pulsarlo.
- Una pausa publicitaria interrumpida un momento ya no se cuenta dos veces.
- Se retira «Ocultar avisos del bloqueador»: el nuevo motor no muestra avisos.
- Permisos sin cambios; se conservan ajustes y contadores.

## 2.0.0 — Twitch Pro
La extensión «Twitch Bonus Autoclaim» pasa a llamarse **Twitch Pro** y se organiza en módulos.

### Novedades
- **Bloqueador de anuncios** (opcional): módulo independiente basado en vaft de TwitchAdSolutions, con parches de
  endurecimiento. Ver [ADBLOCK.md](ADBLOCK.md).
- **Espectadores en modo teatro** (opcional): contador superpuesto arriba a la derecha del reproductor, reutilizando
  el dato de Twitch.
- Popup rediseñado: interruptores independientes, ocultar avisos del bloqueador, contadores y aviso de privacidad.
- Nuevo icono propio (burbuja angular con relieve y barras), con SVG original en `icons/icon.svg`.
- Los ajustes se aplican sin recargar la página (salvo activar/desactivar el bloqueador).

### Cambios internos
- Código modular: `src/core` (ajustes, observador del DOM), `src/modules` (Auto Claim, espectadores, puente del
  bloqueador), `src/adblock` (bloqueador), `popup/`, `_locales/`.
- Un único `MutationObserver` compartido y con agrupación; los módulos paran sus observadores e intervalos al desactivarse.
- Contadores serializados entre pestañas (`navigator.locks`).
- Permisos sin cambios: `storage`, `scripting`, `https://www.twitch.tv/*`.

### Compatibilidad
- Se conservan las claves guardadas de la 1.x (`enabled`, `claims`, `lastClaim`): los datos siguen ahí tras actualizar.
- Si cargas la extensión sin empaquetar, **mantén la misma carpeta**: Chrome deriva el ID de la ruta y cambiarla
  crea una instalación nueva sin tus datos.
- La lógica de reclamación del cofre no cambia.

### Privacidad
Ver [PRIVACY.md](PRIVACY.md). Ya no es cierto que la extensión «no haga peticiones de red»: el bloqueador pide, solo a
Twitch, flujos de respaldo durante las pausas publicitarias.

## 1.2.0
Versión anterior: reclamación automática del cofre de puntos de canal.
