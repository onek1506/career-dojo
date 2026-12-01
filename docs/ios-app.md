# Career Dojo als iPhone-App

Zwei Wege, die sich ergänzen.

## 1. Web-App zum Installieren (fertig)

Auf dem iPhone in Safari: **Teilen → Zum Home-Bildschirm**. Danach startet Career Dojo wie eine App:
eigenes Icon, keine Browserleiste, dunkler Statusbalken.

Was dafür eingebaut ist:
- `public/manifest.json` mit Icons (auch „maskable“ für Android), Startadresse `/?source=app`, Kurzbefehle zu
  Home und Kurs.
- `apple-touch-icon.png` (180 px) und Metadaten für iOS im Root-Layout.
- **App-Modus:** Das Root-Layout setzt vor dem ersten Bild die Klasse `is-app`, wenn die App vom Home-Bildschirm
  läuft. Die Startseite zeigt dann nur die Einstiegsfrage und „Du hast schon ein Konto? Anmelden“, keine
  Werbeabschnitte (`web-only` / `app-only` in `globals.css`).
- **Installationshinweis:** iPhone-Safari bekommt die zwei Schritte in Worten, Chrome und Edge einen
  „Als App installieren“-Knopf. Auf der Startseite ausblendbar, im Profil unter Einstellungen dauerhaft.
- Icons neu erzeugen: `node scripts/make-icons.mjs` (braucht die Systemschrift Georgia, also Windows oder macOS).

Wichtig: Eine installierte Web-App hat auf dem iPhone einen eigenen Speicher. Wer vorher in Safari gelernt hat,
meldet sich in der App einmal an, dann ist der Fortschritt da.

## 2. Native App im App Store (vorbereitet, braucht dich)

Empfohlener Weg: **Capacitor** verpackt die bestehende Web-App in eine native iOS-App. Kein zweiter Codebestand.

**Was du brauchst (kein eigener Mac nötig)**
- Ein iPhone zum Testen und ein Konto im Apple Developer Program (99 € pro Jahr).
- **Gebaut wird mit GitHub Actions auf einem macOS-Runner.** Das Repository ist öffentlich, daher sind diese
  Minuten kostenlos. Xcode läuft dort, nicht bei dir. Zertifikate und Provisioning-Profile erzeugt der Build per
  App-Store-Connect-API-Schlüssel selbst (fastlane), ohne Mac.
- Einmalig von dir: in App Store Connect unter Benutzer und Zugriff → Integrationen einen API-Schlüssel (Rolle
  „App Manager") anlegen und Key-ID, Issuer-ID und `.p8`-Datei **selbst** als GitHub-Secrets eintragen
  (Repository → Settings → Secrets and variables → Actions). Claude sieht die Werte nie.
- Ablauf danach: Push auf master → Workflow baut die App → Upload zu TestFlight → du installierst sie über die
  TestFlight-App auf dem iPhone.
- Play Store: vorerst nicht geplant.
- App-Store-Angaben: Name, Beschreibung, Screenshots, Datenschutzseite, Support-Adresse.
- Das Icon liegt bereit: `assets/app-store-icon-1024.png`.

**Was Apple prüft (Richtlinie 4.2, Mindestfunktionalität)**
Reine Webseiten in einer App-Hülle werden oft abgelehnt. Damit die App durchkommt, sollte sie etwas können,
das die Webseite nicht kann. Naheliegend für Career Dojo:
1. **Erinnerungen** an fällige Wiederholungen als Push-Benachrichtigung (braucht einen kleinen Server-Job).
2. **Offline lernen:** Lektionen sind Daten im Code und lassen sich vollständig in der App mitliefern.

**Ablauf, sobald Mac oder Cloud-Build und Apple-Konto da sind**
1. Capacitor einrichten (`@capacitor/core`, `@capacitor/ios`), App-ID festlegen, z. B. `app.careerdojo`.
2. Die App lädt die Live-Seite oder einen statischen Export; Supabase-Login per Code funktioniert unverändert.
3. Push-Erinnerungen und Offline-Lektionen ergänzen (siehe oben).
4. Mit TestFlight an die Testpersonen aus dem Nutzertest verteilen, dann einreichen.

Aufwand grob: Einrichtung und erster TestFlight-Build 1 bis 2 Sessions, Push-Erinnerungen 1 bis 2 Sessions,
dazu die Apple-Prüfung (meist wenige Tage).
