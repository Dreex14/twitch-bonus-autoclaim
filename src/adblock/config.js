// Ajustes de Twitch Pro para Purple AdBlock (mundo MAIN, justo después de purple.js).
//  · diagnostics: false         → sin registro de canales ni de actividad.
//  · keepBackupSessions: false  → no guarda en la pestaña sesiones asociadas a los canales visitados.
// El resto queda con los valores por defecto de Purple.
window.postMessage({ type: "setSettings", value: { diagnostics: false, keepBackupSessions: false } }, location.origin);
