# Kirándulóhelyek — helyi weboldal (offline)

Nyisd meg az `index.html` fájlt a böngésződben helyben.

Fájlok:
- `index.html`, `about.html`, `gallery.html`, `tools.html`, `contact.html`
- `css/styles.css`
- `js/*` — JavaScript fájlok
- `img/*` — képek
- `olvassel.txt`

ZIP készítés (PowerShell):
```powershell
cd "c:\Users\kovak\OneDrive\Asztali gép\it alapok\beadando"
Compress-Archive -Path * -DestinationPath VezeteknevKeresztnev.zip -Force -Exclude .git