# App Store (Apple) und Play Store (Google): Anleitung

Stand 2026-12. Preise und Regeln vor dem Start auf den offiziellen Seiten gegenprüfen.

## Überblick
| | Apple App Store | Google Play Store |
|---|---|---|
| Konto | Apple Developer Program | Google Play Console |
| Kosten | 99 $/Jahr (in DE 99 €) | 25 $ einmalig |
| Bauen unter Windows | nein, braucht Mac oder Cloud-Mac (Codemagic) | ja, Android Studio oder PWABuilder |
| Testphase | TestFlight, freiwillig | **Pflicht für neue Privatkonten:** geschlossener Test mit mind. 12 Personen, 14 Tage am Stück |
| Prüfung | meist 1 bis 2 Tage | Stunden bis 7 Tage (neue Konten länger) |
| Laufende Kosten für eine kostenlose App | 99 €/Jahr | keine |

## Apple: Schritt für Schritt
1. **Konto:** Auf dem iPhone die App „Apple Developer" laden, mit deiner Apple-ID (2FA an) „Jetzt registrieren",
   Ausweis scannen, 99 € zahlen. Freischaltung meist innerhalb von 48 Stunden. Als Privatperson steht dein Name
   als Anbieter im Store; für einen Firmennamen braucht es eine Firma mit D-U-N-S-Nummer.
2. **App bauen (macht Claude):** Capacitor-Projekt aus der Web-App, dazu zwei native Funktionen gegen die
   „Web-Hülle"-Ablehnung (Offline-Lektionen, lokale Erinnerungen). Siehe `docs/ios-app.md`.
3. **Ohne Mac kompilieren:** Codemagic-Konto (kostenloser Plan mit macOS-Build-Minuten), mit GitHub verbinden.
   In App Store Connect einen **API-Schlüssel** anlegen und ihn **selbst** in Codemagic eintragen (Secret).
   Codemagic signiert und lädt den Build direkt nach App Store Connect hoch.
4. **App anlegen:** appstoreconnect.apple.com → Apps → „+" → Name „Career Dojo", Sprache Deutsch,
   Bundle-ID (z. B. `app.careerdojo.ios`), SKU frei wählbar.
5. **TestFlight:** Build erscheint nach 10 bis 30 Minuten. Interne Tester (bis 100) sofort, externe (bis 10.000)
   nach kurzer Beta-Prüfung, per Link einladen.
6. **Store-Eintrag:** Beschreibung, Schlüsselwörter, Screenshots (6,9" und 6,5"), Support-URL, Datenschutz-URL,
   App-Datenschutz-Angaben (siehe `docs/launch-sprint.md`, Teil 6), Altersfreigabe, Händlerstatus „kein Händler".
7. **Einreichen:** Build wählen, Prüfhinweis mit Demo-Zugang, „Zur Prüfung senden". Danach veröffentlichst du per Knopf.

## Google: Schritt für Schritt
1. **Konto:** play.google.com/console → Konto „Privat" → 25 $ zahlen → Ausweis und Telefonnummer bestätigen
   (dauert einige Tage).
2. **App bauen (macht Claude), zwei Wege:**
   - **Schnell:** Die Web-App als „Trusted Web Activity" verpacken (PWABuilder.com oder Bubblewrap). Läuft unter
     Windows. Die Seite braucht dafür eine Datei `/.well-known/assetlinks.json`.
   - **Gleich wie iOS:** Capacitor, Android Studio unter Windows, signiertes App-Bundle (`.aab`).
3. **App anlegen:** „App erstellen", Name, Sprache, kostenlos. Play App Signing aktiviert lassen.
4. **Pflicht-Formulare:** Datenschutzerklärung (URL), Datensicherheit (welche Daten), Inhaltsbewertung (Fragebogen),
   Zielgruppe (18+ bzw. Studierende), **Link zum Konto löschen** (Webseite, nicht nur in der App).
5. **Geschlossener Test (Pflicht für neue Privatkonten):** mind. 12 Personen per E-Mail-Liste einladen, die
   14 Tage am Stück dabeibleiben. Danach „Produktionszugriff beantragen" mit kurzen Fragen zum Test.
6. **Produktion:** Bundle hochladen, Release erstellen, zur Prüfung senden.

## Reihenfolge-Empfehlung
1. Impressum, Datenschutz, Nutzungsbedingungen online (brauchen Name, Anschrift, E-Mail).
2. Google-Konto jetzt anlegen: Die 14-Tage-Testphase ist der längste Block, die Testpersonen aus dem Nutzertest
   passen dafür.
3. Apple-Konto, wenn die native App gebaut ist (die 99 € laufen ab Anmeldung).

## Login-Mails: Anbieter
Derzeit verschickt **Supabase mit dem eingebauten Mail-Dienst**. Der ist nur für Tests gedacht: sehr wenige Mails
pro Stunde und laut Supabase nur an Adressen aus dem eigenen Team. Für echte Nutzer braucht es eigenes SMTP.
Geplant ist **Resend** (kostenlos bis 3.000 Mails im Monat, 100 pro Tag):
1. Eigene Domain kaufen (z. B. bei INWX oder Cloudflare, ca. 10 bis 15 € pro Jahr).
2. resend.com: Konto, Domain hinzufügen, die angezeigten DNS-Einträge (SPF, DKIM) beim Domain-Anbieter eintragen.
3. In Resend einen API-Schlüssel erzeugen und **selbst** in Supabase eintragen: Authentication → Emails → SMTP
   Settings: Host `smtp.resend.com`, Port 465, Benutzer `resend`, Passwort = API-Schlüssel, Absender z. B.
   `login@deine-domain.de`.
4. Rate-Limit in Supabase (Authentication → Rate Limits) danach auf z. B. 30 Mails pro Stunde setzen.
