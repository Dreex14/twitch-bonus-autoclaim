# Privacidad

Twitch Pro funciona en tu navegador, sin servidores propios. Solo una opción, **desactivada por defecto**, usa un
servicio ajeno a Twitch: los emotes de 7TV en los VODs.

- **Sin telemetría, analíticas ni rastreadores.** Sin cuentas ni servidores del proyecto.
- **Sin código remoto.** Todo el código está en la extensión; nada se descarga ni se ejecuta desde fuera.
- **Sin proxies ni VPN.** El vídeo nunca se redirige por servidores de terceros.
- **Datos guardados** (`chrome.storage.local`, solo en este equipo): los interruptores, el contador de
  cofres, la fecha del último cofre y el contador de pausas detectadas. **No se guarda** qué canales visitas.
- **Permisos:** `storage` (lo anterior), `scripting` (registrar el bloqueador y reinyectar en pestañas ya abiertas
  al instalar/actualizar) y acceso solo a `https://www.twitch.tv/*`.
- **Peticiones de red:** Auto Claim y el contador de espectadores no hacen ninguna. El contador de espectadores reutiliza el dato que Twitch
  ya muestra en la página.
- **El bloqueador de anuncios sí hace peticiones adicionales, pero únicamente a Twitch** (`gql.twitch.tv`,
  `usher.ttvnw.net` y servidores de vídeo de Twitch), al abrir un canal y durante las pausas publicitarias. Qué contienen y por qué:
  ver [ADBLOCK.md](ADBLOCK.md#peticiones-adicionales-que-hace-todas-a-twitch). Reutiliza cabeceras de sesión que
  Twitch ya envía, y solo hacia `gql.twitch.tv`.
- **Emotes de 7TV en VODs (desactivado por defecto).** Solo si lo activas, y solo al abrir un VOD con chat:
  - a `gql.twitch.tv`, el número del VOD, sin tu sesión, para saber de qué canal es;
  - a `7tv.io`, el identificador público de ese canal, para obtener sus emotes;
  - a `cdn.7tv.app`, las imágenes de los emotes que aparecen en el chat.

  Se piden sin cookies y sin indicar la página. Aun así, 7TV recibe tu dirección IP y puede saber de qué canal es el VOD.
  Los emotes se guardan solo en memoria, mientras la pestaña está abierta.
- **Contraprestación honesta:** pedir flujos de vídeo de respaldo es un comportamiento que Twitch puede considerar
  contrario a sus condiciones de uso. Es una decisión tuya activarlo; puedes apagarlo en el popup.
