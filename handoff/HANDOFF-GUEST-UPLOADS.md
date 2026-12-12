# Guest photo & video uploads — handoff

Chapter 8 (Thank You) gets a **"Share your moments"** card, on phone and desktop, right under "With love, Dave, Alyana & Dylan" and above the Add to calendar / Get directions / Read the story again buttons.

- **Phone:** a green "Upload photos & videos" button that opens the upload page in a new tab. No QR code: guests are already on their phones.
- **Desktop:** the same button, plus a small tilted QR code ("or scan with your phone") pointing to the same link.
- **No link set:** the button and QR are replaced by "The upload link opens on party day."

The upload page itself runs on Google Apps Script (your Google account) and saves into your Google Drive: nothing to host for it.

## The upload link
```
https://script.google.com/macros/s/AKfycbx3W7m04_yn_9-RBrLpypRotOi3_wNxhIiIc8IRep3IsmtZykb21i_or6kbXe6NFPk-PA/exec
```
This link is not a secret key: anyone with it can only **add** files to the guest-uploads folder, never see, change or delete anything. It will be public in your GitHub repo, so **close uploads about a week after the party**: in Apps Script set `UPLOADS_OPEN: false` in Code.gs, save, then Deploy → Manage deployments → ✎ → Version: New version → Deploy. The link stays the same; guests then see a "closed" message.

## What's in this folder
- `reference/ch8-phone.dc.html`, `reference/ch8-desktop.dc.html`: the approved Chapter 8 pages. Source of truth for anything unclear.
- `event-screen/`: the full-screen "Share Your Moments" QR page shown on the TV/laptop at the party (optional: you can keep using the Claude link instead). Plain static page: `index.html` + images. It loads the QR library from cdnjs and fonts from Google Fonts.

## Prompt to give your codebase / coding assistant

```
Add a "Share your moments" upload card to Chapter 8 (Thank You), phone and desktop, as described in HANDOFF-GUEST-UPLOADS.md. Use reference/ch8-phone.dc.html and reference/ch8-desktop.dc.html as the source of truth.

1. Add a config constant UPLOAD_URL = 'https://script.google.com/macros/s/AKfycbx3W7m04_yn_9-RBrLpypRotOi3_wNxhIiIc8IRep3IsmtZykb21i_or6kbXe6NFPk-PA/exec'. Only use it if it starts with https://; if it is empty, show the "opens on party day" line instead of the button and QR.
2. Place the card right after the signature line ("With love, Dave, Alyana & Dylan") and before the action buttons, on both layouts. Markup and CSS are in this file; phone and desktop differ (desktop puts the text left and a QR polaroid right).
3. The button is a real <a href={UPLOAD_URL} target="_blank" rel="noopener"> styled as the green pill (.act.up), min height 44px, with the camera icon from the markup.
4. Desktop only: render the QR code as an inline SVG from UPLOAD_URL using the npm package qrcode-generator (error correction 'M'): one <path> with a 1×1 square per dark module, a 2-module white quiet zone, shape-rendering="crispEdges", role="img" aria-label="QR code that opens the photo upload page". Code in "QR logic". Don't load anything from a CDN on the site.
5. Give the card the same entrance animation as the other chapter-8 content (class "a" in the reference = staggered fade-up).
6. Don't change any other chapter or anything else in Chapter 8.
7. Test on 360×640, 390×844 and 1440×900: the phone panel still scrolls to the buttons, the desktop card still fits inside 900px height, the QR scans with a phone camera and opens the upload page.
```

## Markup — phone
```html
<div class="share a">
<span class="tape" aria-hidden="true"></span>
<p class="shk">After the party</p>
<h2 class="shh">Share your moments</h2>
<p class="msg">Took photos or videos at the party? Add them to Dylan's album, and you can view everyone's after the celebration.</p>
<sc-if value="{{hasUpload}}" hint-placeholder-val="{{ true }}">
<div class="acts"><a class="act up" href="{{uploadUrl}}" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" style="stroke-width: 2; stroke-linecap: round; stroke-linejoin: round"><path d="M4 8 H7.5 L9 5.5 H15 L16.5 8 H20 V19 H4 Z M12 16.5 A3.5 3.5 0 1 0 12.01 9.5 A3.5 3.5 0 1 0 12 16.5"></path></svg>Upload photos &amp; videos</a></div>
</sc-if>
<sc-if value="{{noUpload}}" hint-placeholder-val="{{ false }}">
<p class="soon">The upload link opens on party day.</p>
</sc-if>
</div>
```

## Markup — desktop
```html
<div class="share a">
<span class="tape" aria-hidden="true"></span>
<div class="shtxt">
<p class="shk">After the party</p>
<h2 class="shh">Share your moments</h2>
<p class="msg">Took photos or videos at the party? Add them to Dylan's album, and you can view everyone's after the celebration.</p>
<sc-if value="{{hasUpload}}" hint-placeholder-val="{{ true }}">
<div class="acts"><a class="act up" href="{{uploadUrl}}" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" style="stroke-width: 2; stroke-linecap: round; stroke-linejoin: round"><path d="M4 8 H7.5 L9 5.5 H15 L16.5 8 H20 V19 H4 Z M12 16.5 A3.5 3.5 0 1 0 12.01 9.5 A3.5 3.5 0 1 0 12 16.5"></path></svg>Upload photos &amp; videos</a></div>
</sc-if>
<sc-if value="{{noUpload}}" hint-placeholder-val="{{ false }}">
<p class="soon">The upload link opens on party day.</p>
</sc-if>
</div>
<sc-if value="{{hasUpload}}" hint-placeholder-val="{{ true }}">
<div class="shqr"><svg viewBox="{{qrBox}}" role="img" aria-label="QR code that opens the photo upload page" shape-rendering="crispEdges"><rect x="-2" y="-2" width="{{qrSize}}" height="{{qrSize}}" fill="#FFFFFF"></rect><path d="{{qrPath}}" fill="#2A2A3E"></path></svg><p>or scan with your phone</p></div>
</sc-if>
</div>
```
`{{hasUpload}}` / `{{noUpload}}` = whether UPLOAD_URL is set. `{{qrBox}}` = `"-2 -2 N+4 N+4"`, `{{qrSize}}` = `N+4`, `{{qrPath}}` = the path below, where N = module count.

## CSS — both
```css
.share{position:relative;margin:18px auto 4px;max-width:440px;padding:16px 16px 16px;box-sizing:border-box;border-radius:20px;background:rgba(255,253,248,.74);box-shadow:0 10px 24px rgba(40,50,80,.14),inset 0 0 0 1px rgba(109,143,98,.3)}
.share .tape{position:absolute;left:50%;top:-9px;width:84px;height:20px;margin-left:-42px;transform:rotate(-3deg);opacity:.92;background:radial-gradient(circle,rgba(255,255,255,.85) 1.5px,transparent 2.1px) 0 0/8px 8px,#F2A9B2;box-shadow:0 1px 2px rgba(60,40,20,.18)}
.shk{margin:0;font-size:10.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#557A4C}
.shh{margin:2px 0 4px;font-family:'Pinyon Script',cursive;font-weight:400;font-size:32px;line-height:1.1;color:#3A4A7A}
.act.up{background:linear-gradient(135deg,#7FA372,#557A4C);border-color:transparent;color:#FFF9F0;box-shadow:0 8px 18px rgba(85,122,76,.35)}
.act.up:hover{background:linear-gradient(135deg,#86AB79,#5C8253)}
.soon{margin:10px 0 0;font-size:13px;font-style:italic;color:#6B5E7E}
```

## CSS — desktop additions
```css
.share{max-width:none;display:flex;align-items:center;gap:18px;text-align:left}
.share .shtxt{flex:1;min-width:0}
.shqr{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 8px 6px;border-radius:6px;background:#FFFDF7;box-shadow:0 8px 18px rgba(60,40,20,.18);transform:rotate(2deg)}
.shqr svg{display:block;width:104px;height:104px}
.shqr p{margin:0;font-size:11px;font-weight:700;color:#557A4C}
```

## QR logic (desktop)
```js
// npm i qrcode-generator   →   import qrcode from 'qrcode-generator';
  qrFor(u) {
    if (this.qrCache && this.qrCache.u === u) return this.qrCache;
    var out = { u: u, path: '', n: 0 };
    try { if (window.qrcode) { var q = window.qrcode(0, 'M'); q.addData(u); q.make(); var n = q.getModuleCount(), d = ''; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (q.isDark(y, x)) d += 'M' + x + ' ' + y + 'h1v1h-1z'; out.path = d; out.n = n; } } catch (e) {}
    if (out.path) this.qrCache = out; else if (!this.qrWait) { var self = this; this.qrWait = setTimeout(function () { self.qrWait = null; self.forceUpdate(); }, 300); }
    return out;
  }
```
