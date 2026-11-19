# Svatební web – návod

## Soubory
- `index.html` – obsah webu. Vše, co máš přepsat, je označené komentářem `✏️ UPRAV`.
- `style.css` – vzhled (barvy nahoře v `:root`).
- `script.js` – odpočet, menu a odesílání formuláře (není potřeba měnit).

## 1. Úprava obsahu
V `index.html` vyhledej `✏️ UPRAV` a přepiš jména, datum, místo, program, ubytování a kontakty.
Datum pro odpočet je v `data-date="2027-07-31T14:00"`.

## 2. Formulář pro potvrzení účasti (Formspree, zdarma)
1. Zaregistruj se na https://formspree.io
2. **New Form** → pojmenuj ho „Svatba RSVP“ → zadej e-mail, kam mají odpovědi chodit.
3. Zkopíruj ID formuláře (např. `xyzabcd` z adresy `https://formspree.io/f/xyzabcd`).
4. V `index.html` nahraď `VAS_FORMSPREE_ID` tímto ID.
5. Odpovědi ti chodí e-mailem a v dashboardu Formspree je jde exportovat do CSV.
   Zdarma je 50 odpovědí měsíčně.

## 3. Nasazení na GitHub Pages
1. Na github.com → **New repository** → název např. `svatba` → **Public** → **Create repository**.
2. Na stránce nového repozitáře klikni na **uploading an existing file**
   a přetáhni tam `index.html`, `style.css`, `script.js` (případně `foto.jpg`) → **Commit changes**.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, složka `/ (root)` → **Save**.
4. Za 1–2 minuty bude web na `https://TVUJLOGIN.github.io/svatba/`.
5. Úpravy: v repozitáři klikni na soubor → ikona tužky → uprav → **Commit changes**.
   Web se sám aktualizuje do minuty.

## 4. (Volitelně) Vlastní doména, např. `karolinaajaroslav.cz`
1. Kup doménu (Wedos, Forpsi, Active24…).
2. GitHub: **Settings → Pages → Custom domain** → zadej `karolinaajaroslav.cz` → Save.
3. U registrátora nastav DNS:
   - A záznamy pro `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - CNAME pro `www`: `TVUJLOGIN.github.io`
4. Po ověření (až 24 h) zaškrtni **Enforce HTTPS**.

## Vlastní fotka v úvodu
Nahraj fotku jako `foto.jpg` (ideálně na šířku, do ~500 kB) a ve `style.css`
v sekci `.hero` odkomentuj řádek s `url("foto.jpg")`.
