# Chiara Anatomy — Atlante Anatomico (versione blindata, rete chiusa)

Sito statico Unity WebGL, pronto per **GitHub Pages**, con la rete completamente bloccata lato browser.

## Sicurezza / Rete chiusa

Il sito è protetto da una **Content-Security-Policy** (`<meta http-equiv="Content-Security-Policy">` in `index.html`) con:

```
connect-src 'self' blob: data:
```

Questo significa che **il browser stesso rifiuta** qualsiasi `fetch`/`XHR`/`WebSocket`/`sendBeacon` verso un dominio diverso da quello che serve la pagina — anche se il codice WASM compilato di Unity tenta di contattare un server esterno (è successo in fase di test: una chiamata nascosta verso `mods.anatomylearning.com` è stata bloccata).

In aggiunta, un **fetch interceptor** in JavaScript (in testa a `index.html`) intercetta ogni `window.fetch`:
- Simula localmente le risposte di sblocco licenza (`academicaccess.php`, `uploadlicense.php`)
- Per **qualsiasi altra chiamata verso un'origine diversa dalla propria**, risponde con un corpo vuoto invece di lasciarla proseguire verso la rete reale (default-deny)

Altre misure applicate:
- Tracker interno disabilitato (`q1: false`, chiamata `__tkid()` commentata)
- Google Tag Manager completamente commentato (script e noscript)
- Captcha bypassato, sblocco automatico all'avvio
- Script di bot-detection Cloudflare (iframe `cdn-cgi/challenge-platform`) rimosso

## Deploy su GitHub Pages

```powershell
git add -A
git commit -m "Initial commit: offline anatomy atlas, network locked down"
git branch -M main
git remote add origin https://github.com/<tuo-utente>/<tuo-repo>.git
git push -u origin main
```

Poi: Settings → Pages → Source: `main` branch, cartella `/ (root)`.

## Verifica dopo il deploy

Apri il sito pubblicato, premi F12 → tab **Console**: non deve comparire nessun errore CSP relativo a domini diversi dal tuo. Tab **Network**: tutte le richieste devono puntare al tuo stesso dominio GitHub Pages (o `blob:`).
