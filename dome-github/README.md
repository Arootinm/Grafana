# the Dome — Risk Intelligence
**Grafana 13.x white-label branding**

---

## What was changed

| Area | Change |
|---|---|
| **Title** | Browser tab shows "the Dome — Risk Intelligence" |
| **Fonts** | IBM Plex Sans (body), Space Grotesk (brand text), IBM Plex Mono (code/footer) |
| **Colors** | Full dark theme — background `#0a0c11`, sidebar/header `#0c0e15` |
| **Logo** | Grafana icon replaced with animated radar canvas (everywhere: sidebar, header, login) |
| **Sidebar brand** | "the Dome" in Space Grotesk two-tone (grey + white) |
| **Sidebar footer** | "RISK · INTELLIGENCE" with animated green pulse dot |
| **Login page** | Logo 3× bigger, footer links removed, "Powered by Yourfintech" added |
| **Header** | Help (?) button hidden, orphan separator line removed |
| **Profile menu** | "Latest from the blog" item hidden |
| **Scrollbars** | Custom dark scrollbar across all pages |

---

## Folder structure

```
├── deploy/
│   └── index.html          ← Complete drop-in file (easiest option)
│
├── patches/
│   ├── 1-fonts.html        ← Google Fonts links → paste in <head>
│   ├── 2-styles.css        ← All CSS overrides  → paste in <head> inside <style>
│   └── 3-script.js         ← All JS injection   → paste before </body> inside <script>
│
└── docs/
    └── apply-manually.md   ← Step-by-step manual guide
```

---

## Option A — Drop-in replacement (fastest)

1. Stop the Grafana service
2. Back up the original file:
   ```
   C:\Program Files\GrafanaLabs\grafana\public\views\index.html
   ```
3. Copy `deploy/index.html` to that location
4. Restart Grafana

> Requires Administrator on Windows.

---

## Option B — Apply patches manually

See `docs/apply-manually.md` for step-by-step instructions.

---

## Verified on
- Grafana OSS **13.1** on Windows 11
- Chrome (latest)

> Emotion CSS class names (e.g. `css-dcjjik`) may change after a Grafana upgrade.
> Re-verify those selectors in `patches/2-styles.css` using browser DevTools.
