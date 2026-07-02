# How to apply the Dome branding manually

**Target file:**
```
C:\Program Files\GrafanaLabs\grafana\public\views\index.html
```

Open that file in a text editor (run as Administrator).

---

## Step 1 — Change the title

Find:
```html
<title>Grafana</title>
```

Replace with:
```html
<title>the Dome &mdash; Risk Intelligence</title>
```

---

## Step 2 — Add Google Fonts

Copy the contents of `patches/1-fonts.html` and paste it inside `<head>`, just before `</head>`.

---

## Step 3 — Add CSS overrides

Copy the contents of `patches/2-styles.css`, wrap it in `<style>` tags, and paste it inside `<head>` after the fonts from Step 2:

```html
<style>
  /* paste contents of patches/2-styles.css here */
</style>
```

---

## Step 4 — Add JS injection

Copy the contents of `patches/3-script.js`, wrap it in `<script>` tags, and paste it just before `</body>`:

```html
<script>
  /* paste contents of patches/3-script.js here */
</script>
```

---

## Step 5 — Restart Grafana

Run in PowerShell as Administrator:
```powershell
Restart-Service Grafana -Force
```

Then refresh the browser.
