# Supabase: Login-Mail (Code zuerst)

Die App meldet Nutzer primär über den Code aus der Mail an (`verifyOtp`, Typ `email`). Der Code erscheint nur,
wenn das Template `{{ .Token }}` enthält. **Ohne diese Einstellung funktioniert der Code-Login nicht.**

## Wo
Supabase Dashboard → Projekt → Authentication → Emails (bzw. Email Templates) → **Magic Link**.

## Betreff
```
Dein Code für Career-Dojo: {{ .Token }}
```

## Inhalt (HTML)
```html
<h2>Dein Anmeldecode</h2>
<p>Tipp diesen Code in Career-Dojo ein:</p>
<p style="font-size:28px;letter-spacing:6px;font-weight:bold;font-family:monospace">{{ .Token }}</p>
<p>Du kannst dich auch über diesen Link anmelden, wenn du die Mail auf demselben Gerät öffnest:
<a href="{{ .ConfirmationURL }}">Anmelden</a></p>
<p>Du hast keinen Code angefordert? Dann ignoriere diese Mail einfach.</p>
```

## Außerdem (Stand 2026-12-01 eingetragen)
Authentication → URL Configuration:
- **Site URL:** `https://career-dojo.vercel.app` (nicht localhost: Supabase fällt darauf zurück, wenn eine Adresse
  nicht erlaubt ist; so landete der Link früher auf localhost).
- **Redirect URLs:** `https://career-dojo.vercel.app/**` und `http://localhost:3000/**`. Platzhalter, weil die App
  `/auth/callback?next=…` mitschickt.

Hinweis: Steht der Code im Betreff, sehen Nutzer ihn schon in der Benachrichtigung. Wer das nicht möchte, nimmt
`{{ .Token }}` aus dem Betreff heraus.
