# Pre-birthday photoshoot gallery — handoff

The Chapter 3 photoshoot changes from a placeholder strip to a **clothesline of polaroids**, on phone and desktop:
- **Until 7 December 2026, 00:00 Philippine time:** a "Coming soon" card that says the photos will be unveiled on December 7, with a "N days to go" chip.
- **From then on:** 15 polaroids pegged on a sagging rope, gently swaying. Each one develops from milky to full colour the first time it comes into view. Tapping a photo pops its peg and flies it into an enlarged polaroid view; closing flies it back. A "See you on December 13!" card ends the line.

## What's in this folder
- `assets/photoshoot/`: 15 photos, each as `-thumb.webp` (480 px tall, for the clothesline) and `-large.webp` (1600 px on the long side, for the enlarged view). About 2.3 MB in total. The numbers in the file names are your original file numbers.
- `reference/`: the approved Chapter 3 phone and desktop pages. They are the source of truth; copy values from them if anything here is unclear. Image ids in them map to files as listed at the end.

## ⚠️ Keep the photos private until December 7
In this design the date lock only hides the photos on the page; the image files themselves can still be opened directly. On your real site, **don't publish the photo files until December 7**: upload them that day, or serve them from an endpoint that refuses requests before `2026-12-06T16:00:00Z`. Otherwise someone could find them early.

## Prompt to give your codebase / coding assistant

```
Replace the pre-birthday photoshoot section of Chapter 3 (phone and desktop) with the clothesline polaroid gallery described in HANDOFF-PHOTOSHOOT.md. Follow it exactly and use reference/ch3-phone.dc.html and reference/ch3-desktop.dc.html as the source of truth.

1. Copy assets/photoshoot/* to /assets/photoshoot/ and use the PHOTOSHOOT list in "Photo data" (this order is final: photos 14 and 15 are swapped compared with the file numbers).
2. Reveal date: before 2026-12-07 00:00 Asia/Manila (2026-12-06T16:00:00Z) show the "Coming soon" card with the date and the "N days to go" chip (see "Reveal logic"); from then on show the gallery. If the page is open at midnight, switch automatically (check every 30 s). Keep a preview flag for testing, off in production. Make sure the photo files aren't publicly reachable before that time (see the warning above).
3. Clothesline: markup from "Markup", CSS from "CSS" (phone and desktop values differ). Phone: the line hangs across the scene between the chapter title and the panel; each photo is as tall as that space allows (minus 56 px reserved for the music button) but never wider than the screen. Desktop: full width with prev/next arrows.
4. Behaviour (code in "Logic"):
   - swipe on touch; on mouse, drag to scroll (only counts as a drag after 6 px of movement, so plain clicks still open photos) and mouse wheel scrolls sideways;
   - desktop: hide the left arrow at the start and the right arrow at the end;
   - photos "develop" (filter from milky to none over 1.6 s) the first time ≥45% is visible;
   - tap → the clicked polaroid's peg pops open and the polaroid flies (FLIP animation, ~560 ms) into the enlarged view; close (button or Escape) → it flies back to its spot (scrolling the line if needed) and the peg clips shut;
   - enlarged view: photo keeps its own aspect ratio inside a polaroid frame, counter "N / 15", prev/next buttons, arrow keys, swipe left/right;
   - ending card "See you on December 13!" after photo 15 (no button; the panel already has Next: Dress code);
   - prefers-reduced-motion: no sway, no develop effect, no flight.
5. Phone panel: in the gallery it shrinks to its content ("15 photos" · "Back to the game" + one line of help). Keep the panel's real height in a CSS variable (--sheeth) so the clothesline and the music button can sit right above it.
6. Music egg button on Chapter 3 phone: left 12px, bottom = panel height + 8px.
7. Don't change the milestone game or any other chapter.
8. Test on 360×640, 390×844 and 1440×900: before and after the reveal date, swiping/dragging, clicking a photo, closing it, the ending card.
```

## Photo data
```js
const PHOTOSHOOT = [
  { large: '/assets/photoshoot/photoshoot-01-large.webp', thumb: '/assets/photoshoot/photoshoot-01-thumb.webp', ar: 1.4996 },   // #1
  { large: '/assets/photoshoot/photoshoot-02-large.webp', thumb: '/assets/photoshoot/photoshoot-02-thumb.webp', ar: 0.6475 },   // #2
  { large: '/assets/photoshoot/photoshoot-03-large.webp', thumb: '/assets/photoshoot/photoshoot-03-thumb.webp', ar: 0.7506 },   // #3
  { large: '/assets/photoshoot/photoshoot-04-large.webp', thumb: '/assets/photoshoot/photoshoot-04-thumb.webp', ar: 1.4886 },   // #4
  { large: '/assets/photoshoot/photoshoot-05-large.webp', thumb: '/assets/photoshoot/photoshoot-05-thumb.webp', ar: 0.6664 },   // #5
  { large: '/assets/photoshoot/photoshoot-06-large.webp', thumb: '/assets/photoshoot/photoshoot-06-thumb.webp', ar: 1.4681 },   // #6
  { large: '/assets/photoshoot/photoshoot-07-large.webp', thumb: '/assets/photoshoot/photoshoot-07-thumb.webp', ar: 0.7742 },   // #7
  { large: '/assets/photoshoot/photoshoot-08-large.webp', thumb: '/assets/photoshoot/photoshoot-08-thumb.webp', ar: 0.6664 },   // #8
  { large: '/assets/photoshoot/photoshoot-09-large.webp', thumb: '/assets/photoshoot/photoshoot-09-thumb.webp', ar: 0.6664 },   // #9
  { large: '/assets/photoshoot/photoshoot-10-large.webp', thumb: '/assets/photoshoot/photoshoot-10-thumb.webp', ar: 0.6758 },   // #10
  { large: '/assets/photoshoot/photoshoot-11-large.webp', thumb: '/assets/photoshoot/photoshoot-11-thumb.webp', ar: 1.3714 },   // #11
  { large: '/assets/photoshoot/photoshoot-12-large.webp', thumb: '/assets/photoshoot/photoshoot-12-thumb.webp', ar: 1.4996 },   // #12
  { large: '/assets/photoshoot/photoshoot-13-large.webp', thumb: '/assets/photoshoot/photoshoot-13-thumb.webp', ar: 1.4697 },   // #13
  { large: '/assets/photoshoot/photoshoot-15-large.webp', thumb: '/assets/photoshoot/photoshoot-15-thumb.webp', ar: 1.4760 },   // #14
  { large: '/assets/photoshoot/photoshoot-14-large.webp', thumb: '/assets/photoshoot/photoshoot-14-thumb.webp', ar: 0.7207 },   // #15
];
// ar = width / height. Use `thumb` on the clothesline and `large` in the enlarged view.
```

## Reveal logic
```js
revealAt() { return Date.UTC(2026, 11, 7, -8, 0, 0); }   // 7 Dec 2026 00:00 in Manila (UTC+8)
    // photos stay hidden behind "Coming soon" until the reveal day (midnight, Philippine time), unless previewPhotos is on
    var revealAt = this.revealAt(), nowT = Date.now(), revealed = !!this.props.previewPhotos || nowT >= revealAt;
    var hasPhotos = revealed && this.photoshoot.some(function (p) { return !!p.src; });
    var rmn = new Date(nowT + 8 * 3600000), rdt = new Date(revealAt + 8 * 3600000);
    var rdays = Math.round((Date.UTC(rdt.getUTCFullYear(), rdt.getUTCMonth(), rdt.getUTCDate()) - Date.UTC(rmn.getUTCFullYear(), rmn.getUTCMonth(), rmn.getUTCDate())) / 86400000);
    var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var revealLabel = MONTHS[rdt.getUTCMonth()] + ' ' + rdt.getUTCDate();
    var soonChip = rdays > 1 ? rdays + ' days to go' : rdays === 1 ? 'Unveiling tomorrow!' : 'Unveiling today!';
```
"Coming soon" card text: *Dylan's pre-birthday photoshoot will be unveiled on {revealLabel}. Check back then for a peek at his big-day portraits!* plus the chip `<span class="soonchip"><i></i>{soonChip}</span>`.

## Markup — phone (clothesline sits in the scene, before the panel)
```html
<sc-if value="{{galleryStrip}}" hint-placeholder-val="{{ false }}">
<div class="cline">
<div class="cltrack" role="list" aria-label="Pre-birthday photos" ref="{{setStrip}}">
<sc-for list="{{photos}}" as="p" hint-placeholder-count="5">
<div class="clitem" role="listitem" style="{{p.itemStyle}}">
<svg class="rope" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 Q50 22 100 4" fill="none" stroke="#C9A97A" style="stroke-width: 2.2; vector-effect: non-scaling-stroke"></path></svg>
<div class="hang" style="{{p.hangStyle}}">
<span class="peg" aria-hidden="true"></span>
<button class="pol" type="button" data-i="{{p.idx}}" style="{{p.polStyle}}" onClick="{{p.open}}" aria-label="Enlarge photo {{p.num}} of {{photoCount}}"><img src="{{p.thumb}}" alt="{{p.alt}}" loading="lazy"><span class="pnum">{{p.label}}</span></button>
</div>
</div>
</sc-for>
<div class="clitem" role="listitem" style="--ar: 0.95">
<svg class="rope" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 Q50 22 100 4" fill="none" stroke="#C9A97A" style="stroke-width: 2.2; vector-effect: non-scaling-stroke"></path></svg>
<div class="hang" style="--tilt: 2deg; animation-delay: -1.3s">
<span class="peg" aria-hidden="true"></span>
<div class="pol endpol dev" style="--d: 1.2s">
<div class="endcard">
<span class="hearts" aria-hidden="true">♡ ♡ ♡</span>
<p class="ek">That's all for now</p>
<p class="et">See you on December 13!</p>
<p class="es">Thank you for celebrating Dylan's baptism and first birthday with us.</p>
</div>
<span class="pnum">♡</span>
</div>
</div>
</div>
</div>
</div>
</sc-if>
```

## Markup — desktop
```html
<sc-if value="{{galleryStrip}}" hint-placeholder-val="{{ false }}">
<div class="cline">
<div class="cltrack" role="list" aria-label="Pre-birthday photos" ref="{{setStrip}}">
<sc-for list="{{photos}}" as="p" hint-placeholder-count="5">
<div class="clitem" role="listitem" style="{{p.itemStyle}}">
<svg class="rope" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 Q50 22 100 4" fill="none" stroke="#C9A97A" style="stroke-width: 2.2; vector-effect: non-scaling-stroke"></path></svg>
<div class="hang" style="{{p.hangStyle}}">
<span class="peg" aria-hidden="true"></span>
<button class="pol" type="button" data-i="{{p.idx}}" style="{{p.polStyle}}" onClick="{{p.open}}" aria-label="Enlarge photo {{p.num}} of {{photoCount}}"><img src="{{p.thumb}}" alt="{{p.alt}}" loading="lazy"><span class="pnum">{{p.label}}</span></button>
</div>
</div>
</sc-for>
<div class="clitem" role="listitem" style="--ar: 0.82">
<svg class="rope" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4 Q50 22 100 4" fill="none" stroke="#C9A97A" style="stroke-width: 2.2; vector-effect: non-scaling-stroke"></path></svg>
<div class="hang" style="--tilt: 2deg; animation-delay: -1.3s">
<span class="peg" aria-hidden="true"></span>
<div class="pol endpol dev" style="--d: 1.2s">
<div class="endcard">
<span class="hearts" aria-hidden="true">♡ ♡ ♡</span>
<p class="ek">That's all for now</p>
<p class="et">See you on December 13!</p>
<p class="es">Thank you for celebrating Dylan's baptism and first birthday with us.</p>
</div>
<span class="pnum">♡</span>
</div>
</div>
</div>
</div>
<button class="arrow" type="button" style="left: -10px" onClick="{{stripPrev}}" aria-label="Previous photos"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 L5 8 L10 13" fill="none" stroke="#F5EBD5" style="stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round"></path></svg></button>
<button class="arrow" type="button" style="right: -10px" onClick="{{stripNext}}" aria-label="Next photos"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3 L11 8 L6 13" fill="none" stroke="#F5EBD5" style="stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round"></path></svg></button>
</div>
</sc-if>
```
Per-photo values (from the page's render code):
```js
      var tilts = [-3, 2.2, -1.4, 3, -2.4, 1.6, -2, 2.6];
      return { num: i + 1, src: p.src, thumb: p.thumb || p.src, hasSrc: !!p.src, noSrc: !p.src, caption: p.caption || '', alt: p.caption || ('Pre-birthday photo ' + (i + 1) + ' of Dylan'),
        label: String(i + 1), itemStyle: '--ar: ' + (p.ar || 0.75), hangStyle: '--tilt: ' + tilts[i % tilts.length] + 'deg; animation-delay: -' + ((i * 0.7) % 4.4).toFixed(2) + 's',
        polStyle: '--d: ' + (0.15 + i * 0.07).toFixed(2) + 's',
        idx: i, arStyle: '--ar: ' + (p.ar || 0.75),
```

## CSS — phone
```css
/* pre-birthday photoshoot: polaroids pegged on a clothesline, gently swaying; swipe along the line, tap to enlarge */
.cline{position:absolute;z-index:6;left:0;right:0;top:var(--clt,92px);height:calc(100cqh - var(--sheeth, clamp(320px, 55.2cqh, 600px)) - var(--clt,92px) - 56px);--phmax:calc(100cqh - var(--sheeth, clamp(320px, 55.2cqh, 600px)) - var(--clt,92px) - 140px);--pad:8px;--gap:18px}
.clitem{--ph:max(110px, min(var(--phmax), calc((100cqw - 58px) / var(--ar))))}
@container (max-height: 720px){.cline{--clt:64px}}
.cltrack{display:flex;height:100%;padding:0 10px;box-sizing:border-box;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.cltrack::-webkit-scrollbar{display:none}
.cltrack.drag{cursor:grabbing;scroll-snap-type:none}
.cltrack.drag .pol{pointer-events:none}
.cltrack{cursor:grab}
.clitem{flex:none;position:relative;height:100%;width:calc(var(--ph) * var(--ar) + 2 * var(--pad) + var(--gap));scroll-snap-align:center}
.rope{position:absolute;left:-1px;top:0;width:calc(100% + 2px);height:24px;overflow:visible;filter:drop-shadow(0 2px 1px rgba(16,42,32,.25))}
.hang{position:absolute;left:0;right:0;top:9px;display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;rotate:var(--tilt,0deg);animation:clsway 4.4s ease-in-out infinite}
@keyframes clsway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.peg{position:relative;z-index:2;width:9px;height:24px;margin-bottom:-13px;border-radius:3px;background:linear-gradient(90deg,#A87648,#D9AE7E 50%,#A87648);box-shadow:0 2px 3px rgba(40,24,10,.35)}
.peg::after{content:"";position:absolute;left:1px;right:1px;top:9px;height:3px;border-radius:2px;background:#7A5634}
.pol{display:block;padding:var(--pad) var(--pad) calc(var(--pad) * 3.4);border:0;border-radius:3px;background:#FFFCF4;box-shadow:0 12px 20px rgba(16,42,32,.3),0 0 0 1px rgba(201,162,78,.18);cursor:pointer;transition:transform .25s ease;animation:clpeg .8s cubic-bezier(.3,1.45,.5,1) backwards;animation-delay:var(--d,0s)}
.pol:hover{transform:translateY(-4px) scale(1.02)}
.pol:focus-visible{outline:2px solid #F5D68A;outline-offset:3px}
.pol img{display:block;height:var(--ph);width:calc(var(--ph) * var(--ar));object-fit:cover;border-radius:2px;background:#E9DFCB}
.pnum{display:block;margin-top:5px;font-family:'Pinyon Script',cursive;line-height:1;color:#7A5E42;text-align:center}
.pnum{font-size:20px}
.sheet.compact{height:auto}
.sheet.compact .body{flex:none;overflow:visible;padding-top:22px;padding-bottom:6px}
.sheet.compact .gallerybox .row{min-height:0}
@keyframes clpeg{from{opacity:0;transform:translateY(-34px) rotate(-10deg)}to{opacity:1;transform:none}}
/* (4) instant-film developing: pale and milky at first, colour blooms in over ~1.6s */
.pol img{filter:brightness(1.55) contrast(.42) saturate(.15) sepia(.35) blur(1.2px);transition:filter 1.6s ease-out .1s}
.pol.dev img{filter:none}
.pol.away{visibility:hidden}
.lb{animation:lbin .35s ease-out}
.lb.leaving{background:rgba(16,42,32,0);transition:background .45s ease}
.lb.leaving > :not(img){opacity:0;transition:opacity .2s ease}
@keyframes lbin{from{background:rgba(16,42,32,0)}}
/* (9) the last card on the line */
.endcard{container-type:size;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(3px, 2.5cqh, 9px);box-sizing:border-box;width:calc(var(--ph) * var(--ar));height:var(--ph);padding:clamp(8px, 6cqw, 16px);text-align:center;border-radius:2px;background:radial-gradient(circle at 50% 30%,#FFF6DF,#F6E7C6 70%);color:#3B2E22}
.endcard .ek{margin:0;font-size:clamp(8px, 4.2cqw, 11px);font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#9A7B4F}
.endcard .et{margin:0;font-family:'Pinyon Script',cursive;font-size:clamp(18px, 12cqw, 34px);line-height:1.05;color:#3E6E3A}
.endcard .es{margin:0;font-size:clamp(10px, 5.2cqw, 13px);line-height:1.45;color:#5E4A36}
.endcard .eb{margin-top:4px;display:inline-flex;align-items:center;gap:6px;height:clamp(28px, 15cqw, 40px);padding:0 clamp(10px, 6cqw, 16px);white-space:nowrap;border:0;border-radius:999px;background:#2F5A2E;color:#F7EBCF;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;box-shadow:0 6px 14px rgba(47,90,46,.3)}
.endcard .eb{font-size:clamp(11px, 5.4cqw, 14px)}
.endcard .eb:hover{background:#3B6E39}
.endcard .eb:focus-visible{outline:2px solid #F5D68A;outline-offset:3px}
.endcard .hearts{color:#E39A8C;font-size:14px;letter-spacing:.3em}
.pol.endpol{cursor:default}
.pol.endpol:hover{transform:none}
@media (prefers-reduced-motion: reduce){.pol img{transition:none}.lb{animation:none}}
/* enlarged photo keeps its own shape, framed like a polaroid */
.lb img.big{width:min(90cqw, calc(62cqh * var(--ar, 1)));height:auto;aspect-ratio:var(--ar, auto);object-fit:contain;max-width:none;max-height:none;border:8px solid #FFFCF4;border-bottom-width:30px;border-radius:4px}
.soonchip{display:inline-flex;align-items:center;gap:6px;margin-top:6px;padding:4px 12px;border-radius:999px;background:rgba(62,110,58,.14);color:#2F5A2E;font-size:12px;font-weight:800;letter-spacing:.04em}
.soonchip i{width:7px;height:7px;border-radius:50%;background:#E5A85A;box-shadow:0 0 8px 2px rgba(229,168,90,.7)}
@media (prefers-reduced-motion: reduce){.hang{animation:none}.pol{animation:none}}
```

## CSS — desktop
```css
/* pre-birthday photoshoot: polaroids pegged on a clothesline, gently swaying; swipe along the line, tap to enlarge */
.cline{position:absolute;z-index:6;left:0;right:0;top:132px;height:610px;--ph:390px;--pad:12px;--gap:64px}
.cltrack{display:flex;height:100%;padding:0 96px;box-sizing:border-box;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.cltrack::-webkit-scrollbar{display:none}
.cltrack.drag{cursor:grabbing;scroll-snap-type:none}
.cltrack.drag .pol{pointer-events:none}
.cltrack{cursor:grab}
.clitem{flex:none;position:relative;height:100%;width:calc(var(--ph) * var(--ar) + 2 * var(--pad) + var(--gap));scroll-snap-align:center}
.rope{position:absolute;left:-1px;top:0;width:calc(100% + 2px);height:24px;overflow:visible;filter:drop-shadow(0 2px 1px rgba(16,42,32,.25))}
.hang{position:absolute;left:0;right:0;top:9px;display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;rotate:var(--tilt,0deg);animation:clsway 4.4s ease-in-out infinite}
@keyframes clsway{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.peg{position:relative;z-index:2;width:9px;height:24px;margin-bottom:-13px;border-radius:3px;background:linear-gradient(90deg,#A87648,#D9AE7E 50%,#A87648);box-shadow:0 2px 3px rgba(40,24,10,.35)}
.peg::after{content:"";position:absolute;left:1px;right:1px;top:9px;height:3px;border-radius:2px;background:#7A5634}
.pol{display:block;padding:var(--pad) var(--pad) calc(var(--pad) * 3.4);border:0;border-radius:3px;background:#FFFCF4;box-shadow:0 12px 20px rgba(16,42,32,.3),0 0 0 1px rgba(201,162,78,.18);cursor:pointer;transition:transform .25s ease;animation:clpeg .8s cubic-bezier(.3,1.45,.5,1) backwards;animation-delay:var(--d,0s)}
.pol:hover{transform:translateY(-4px) scale(1.02)}
.pol:focus-visible{outline:2px solid #F5D68A;outline-offset:3px}
.pol img{display:block;height:var(--ph);width:calc(var(--ph) * var(--ar));object-fit:cover;border-radius:2px;background:#E9DFCB}
.pnum{display:block;margin-top:5px;font-family:'Pinyon Script',cursive;line-height:1;color:#7A5E42;text-align:center}
.cline .arrow{top:calc(50% + 10px)}
.cline .arrow[style*="left"]{left:28px !important}
.cline .arrow[style*="right"]{right:28px !important}
.cline .arrow{transition:opacity .25s ease,transform .25s ease}
.cline[data-atstart="1"] .arrow[style*="left"],.cline[data-atend="1"] .arrow[style*="right"]{opacity:0;pointer-events:none;transform:scale(.8)}
.pnum{font-size:26px}
@keyframes clpeg{from{opacity:0;transform:translateY(-34px) rotate(-10deg)}to{opacity:1;transform:none}}
/* (4) instant-film developing: pale and milky at first, colour blooms in over ~1.6s */
.pol img{filter:brightness(1.55) contrast(.42) saturate(.15) sepia(.35) blur(1.2px);transition:filter 1.6s ease-out .1s}
.pol.dev img{filter:none}
.pol.away{visibility:hidden}
.lb{animation:lbin .35s ease-out}
.lb.leaving{background:rgba(16,42,32,0);transition:background .45s ease}
.lb.leaving > :not(img){opacity:0;transition:opacity .2s ease}
@keyframes lbin{from{background:rgba(16,42,32,0)}}
/* (9) the last card on the line */
.endcard{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;box-sizing:border-box;width:calc(var(--ph) * var(--ar));height:var(--ph);padding:18px;text-align:center;border-radius:2px;background:radial-gradient(circle at 50% 30%,#FFF6DF,#F6E7C6 70%);color:#3B2E22}
.endcard .ek{margin:0;font-size:12.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#9A7B4F}
.endcard .et{margin:0;font-family:'Pinyon Script',cursive;font-size:38px;line-height:1.05;color:#3E6E3A}
.endcard .es{margin:0;font-size:15.6px;line-height:1.45;color:#5E4A36}
.endcard .eb{margin-top:5px;display:inline-flex;align-items:center;gap:6px;height:48px;padding:0 20px;border:0;border-radius:999px;background:#2F5A2E;color:#F7EBCF;font-family:inherit;font-size:16.9px;font-weight:700;cursor:pointer;box-shadow:0 6px 14px rgba(47,90,46,.3)}
.endcard .eb:hover{background:#3B6E39}
.endcard .eb:focus-visible{outline:2px solid #F5D68A;outline-offset:3px}
.endcard .hearts{color:#E39A8C;font-size:18px;letter-spacing:.3em}
.pol.endpol{cursor:default}
.pol.endpol:hover{transform:none}
@media (prefers-reduced-motion: reduce){.pol img{transition:none}.lb{animation:none}}
/* enlarged photo keeps its own shape, framed like a polaroid */
.lb img.big{width:min(1080px, calc(620px * var(--ar, 1)));height:auto;aspect-ratio:var(--ar, auto);object-fit:contain;max-width:none;max-height:none;border:12px solid #FFFCF4;border-bottom-width:44px;border-radius:4px}
.soonchip{display:inline-flex;align-items:center;gap:6px;margin-top:6px;padding:4px 12px;border-radius:999px;background:rgba(62,110,58,.14);color:#2F5A2E;font-size:13px;font-weight:800;letter-spacing:.04em}
.soonchip i{width:7px;height:7px;border-radius:50%;background:#E5A85A;box-shadow:0 0 8px 2px rgba(229,168,90,.7)}
@media (prefers-reduced-motion: reduce){.hang{animation:none}.pol{animation:none}}
```

## Logic (same on phone and desktop)
```js
  /* clothesline: drag with the mouse or use the mouse wheel to scroll it sideways; the desktop arrows hide at either end */
  initLine(el) {
    if (!el || el.clInit) return; el.clInit = true;
    this.initDevelop(el);
    var down = null, moved = false;
    var ends = function () {
      var wrap = el.parentNode; if (!wrap || !el.clientWidth) return;
      var max = el.scrollWidth - el.clientWidth;
      wrap.setAttribute('data-atstart', el.scrollLeft <= 4 ? '1' : '0');
      wrap.setAttribute('data-atend', el.scrollLeft >= max - 4 ? '1' : '0');
    };
    el.addEventListener('scroll', ends, { passive: true });
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(ends); ro.observe(el); }
    el.querySelectorAll('img').forEach(function (im) { im.addEventListener('load', ends); });
    setTimeout(ends, 50); setTimeout(ends, 900);
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) { el.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = { x: e.clientX, left: el.scrollLeft }; moved = false;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return; var dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; el.classList.add('drag'); }
      if (moved) el.scrollLeft = down.left - dx;
    });
    window.addEventListener('pointerup', function () { if (!down) return; down = null; el.classList.remove('drag'); });
    // a real drag shouldn't also open a photo; a plain click still does
    el.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } moved = false; }, true);
  }
  /* phone: keep --sheeth on the stage equal to the panel's real height, so the clothesline uses all the space above it */
  initSheet(el) {
    if (!el || el.shInit) return; el.shInit = true;
    var go = function () { var st = el.closest('.stage') || el.parentNode; if (st && el.offsetHeight) st.style.setProperty('--sheeth', el.offsetHeight + 'px'); };
    go(); setTimeout(go, 60); if ('ResizeObserver' in window) new ResizeObserver(go).observe(el);
  }
  /* (1) unpeg & fly: the tapped polaroid pops off its peg and flies to the centre; closing flies it back and the peg clips it again */
  reduced() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  polAt(i) { return this.root ? this.root.querySelector('.pol[data-i="' + i + '"]') : null; }
  openPhoto(i, src) {
    var self = this, r = this.root;
    if (this.flying) return;
    this.setState({ lb: i });
    if (!src || !r || this.reduced() || !src.animate) return;
    var from = src.getBoundingClientRect(), peg = src.parentNode && src.parentNode.querySelector('.peg'), tries = 0;
    if (peg && peg.animate) peg.animate([{ transform: 'none' }, { transform: 'translateY(-10px) rotate(-28deg)', offset: .45 }, { transform: 'translateY(-4px) rotate(-12deg)' }], { duration: 520, easing: 'ease-out', fill: 'forwards' });
    (function wait() {
      var big = r.querySelector('.lb img.big');
      if (!big || !big.getBoundingClientRect().width) { if (tries++ < 30) requestAnimationFrame(wait); return; }
      src.classList.add('away');
      var to = big.getBoundingClientRect(), tilt = parseFloat(getComputedStyle(src.parentNode).rotate) || 0;
      big.style.transformOrigin = '0 0';
      big.animate([
        { transform: 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + (from.width / to.width) + ',' + (from.height / to.height) + ') rotate(' + tilt + 'deg)' },
        { transform: 'translate(0,0) scale(1) rotate(0deg)' }
      ], { duration: 560, easing: 'cubic-bezier(.2,.85,.25,1)' });
    })();
  }
  closePhoto() {
    var self = this, r = this.root, i = this.state.lb;
    if (i === null || i === undefined || this.flying) return;
    var big = r && r.querySelector('.lb img.big'), lb = r && r.querySelector('.lb');
    var done = function () {
      self.flying = false;
      if (r) r.querySelectorAll('.pol.away').forEach(function (p) { p.classList.remove('away'); });
      self.setState({ lb: null });
      var pol = self.polAt(i), peg = pol && pol.parentNode && pol.parentNode.querySelector('.peg');
      if (peg && peg.animate) { peg.getAnimations().forEach(function (a) { a.cancel(); }); peg.animate([{ transform: 'translateY(-6px) rotate(-16deg)' }, { transform: 'translateY(2px) rotate(4deg)', offset: .6 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }
      if (r) r.querySelectorAll('.peg').forEach(function (pg) { if (pg !== peg) pg.getAnimations().forEach(function (a) { a.cancel(); }); });
    };
    var pol = this.polAt(i), track = r && r.querySelector('.cltrack');
    if (!big || !pol || !big.animate || this.reduced()) { done(); return; }
    // bring the photo's spot on the line into view first, so it has somewhere to land
    if (track) { var pr = pol.getBoundingClientRect(), tr = track.getBoundingClientRect(); if (pr.left < tr.left || pr.right > tr.right) track.scrollLeft += (pr.left + pr.width / 2) - (tr.left + tr.width / 2); }
    pol.classList.add('away');
    var from = big.getBoundingClientRect(), to = pol.getBoundingClientRect(), tilt = parseFloat(getComputedStyle(pol.parentNode).rotate) || 0;
    this.flying = true;
    big.style.transformOrigin = '0 0';
    if (lb) lb.classList.add('leaving');
    var a = big.animate([
      { transform: 'none' },
      { transform: 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px) scale(' + (to.width / from.width) + ',' + (to.height / from.height) + ') rotate(' + tilt + 'deg)' }
    ], { duration: 480, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
    a.onfinish = done;
    setTimeout(function () { if (self.flying) done(); }, 900);
  }
  /* (4) photos develop like instant film the first time they come into view */
  initDevelop(el) {
    var pols = el.querySelectorAll('.pol');
    if (this.reduced() || !('IntersectionObserver' in window)) { pols.forEach(function (p) { p.classList.add('dev'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dev'); io.unobserve(e.target); } });
    }, { root: el, threshold: 0.45 });
    pols.forEach(function (p) { io.observe(p); });
    this.devIO = io;
  }
  /* reveal day for the photoshoot: YYYY-MM-DD in Tweaks, counted from midnight Philippine time (UTC+8) */
  revealAt() { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(this.props.photosRevealOn ?? '2026-12-07').trim()); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], -8, 0, 0) : 0; }
  initGallery() {
    var self = this;
    // flip from "Coming soon" to the photos on its own at midnight, if the page is open then
    if (Date.now() < this.revealAt()) this.revTimer = setInterval(function () { if (Date.now() >= self.revealAt()) { clearInterval(self.revTimer); self.forceUpdate(); } }, 30000);
    // arrow keys and Escape for the enlarged photo
    this.onKey = function (e) {
      if (self.state.lb === null || self.state.lb === undefined) return;
      var n = self.photoCountNow || 1;
      if (e.key === 'ArrowRight') self.setState({ lb: (self.state.lb + 1) % n });
      else if (e.key === 'ArrowLeft') self.setState({ lb: (self.state.lb - 1 + n) % n });
      else if (e.key === 'Escape') self.closePhoto();
    };
    document.addEventListener('keydown', this.onKey);
  }
```
Phone only: panel height tracking (the panel element gets `ref` → `initSheet`; in the gallery it gets the class `sheet compact`):
```js
  /* phone: keep --sheeth on the stage equal to the panel's real height, so the clothesline uses all the space above it */
  initSheet(el) {
    if (!el || el.shInit) return; el.shInit = true;
    var go = function () { var st = el.closest('.stage') || el.parentNode; if (st && el.offsetHeight) st.style.setProperty('--sheeth', el.offsetHeight + 'px'); };
    go(); setTimeout(go, 60); if ('ResizeObserver' in window) new ResizeObserver(go).observe(el);
  }
  /* (1) unpeg & fly: the tapped polaroid pops off its peg and flies to the centre; closing flies it back and the peg clips it again */
  reduced() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  polAt(i) { return this.root ? this.root.querySelector('.pol[data-i="' + i + '"]') : null; }
  openPhoto(i, src) {
    var self = this, r = this.root;
    if (this.flying) return;
    this.setState({ lb: i });
    if (!src || !r || this.reduced() || !src.animate) return;
    var from = src.getBoundingClientRect(), peg = src.parentNode && src.parentNode.querySelector('.peg'), tries = 0;
    if (peg && peg.animate) peg.animate([{ transform: 'none' }, { transform: 'translateY(-10px) rotate(-28deg)', offset: .45 }, { transform: 'translateY(-4px) rotate(-12deg)' }], { duration: 520, easing: 'ease-out', fill: 'forwards' });
    (function wait() {
      var big = r.querySelector('.lb img.big');
      if (!big || !big.getBoundingClientRect().width) { if (tries++ < 30) requestAnimationFrame(wait); return; }
      src.classList.add('away');
      var to = big.getBoundingClientRect(), tilt = parseFloat(getComputedStyle(src.parentNode).rotate) || 0;
      big.style.transformOrigin = '0 0';
      big.animate([
        { transform: 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + (from.width / to.width) + ',' + (from.height / to.height) + ') rotate(' + tilt + 'deg)' },
        { transform: 'translate(0,0) scale(1) rotate(0deg)' }
      ], { duration: 560, easing: 'cubic-bezier(.2,.85,.25,1)' });
    })();
  }
  closePhoto() {
    var self = this, r = this.root, i = this.state.lb;
    if (i === null || i === undefined || this.flying) return;
    var big = r && r.querySelector('.lb img.big'), lb = r && r.querySelector('.lb');
    var done = function () {
      self.flying = false;
      if (r) r.querySelectorAll('.pol.away').forEach(function (p) { p.classList.remove('away'); });
      self.setState({ lb: null });
      var pol = self.polAt(i), peg = pol && pol.parentNode && pol.parentNode.querySelector('.peg');
      if (peg && peg.animate) { peg.getAnimations().forEach(function (a) { a.cancel(); }); peg.animate([{ transform: 'translateY(-6px) rotate(-16deg)' }, { transform: 'translateY(2px) rotate(4deg)', offset: .6 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }); }
      if (r) r.querySelectorAll('.peg').forEach(function (pg) { if (pg !== peg) pg.getAnimations().forEach(function (a) { a.cancel(); }); });
    };
    var pol = this.polAt(i), track = r && r.querySelector('.cltrack');
    if (!big || !pol || !big.animate || this.reduced()) { done(); return; }
    // bring the photo's spot on the line into view first, so it has somewhere to land
    if (track) { var pr = pol.getBoundingClientRect(), tr = track.getBoundingClientRect(); if (pr.left < tr.left || pr.right > tr.right) track.scrollLeft += (pr.left + pr.width / 2) - (tr.left + tr.width / 2); }
    pol.classList.add('away');
    var from = big.getBoundingClientRect(), to = pol.getBoundingClientRect(), tilt = parseFloat(getComputedStyle(pol.parentNode).rotate) || 0;
    this.flying = true;
    big.style.transformOrigin = '0 0';
    if (lb) lb.classList.add('leaving');
    var a = big.animate([
      { transform: 'none' },
      { transform: 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px) scale(' + (to.width / from.width) + ',' + (to.height / from.height) + ') rotate(' + tilt + 'deg)' }
    ], { duration: 480, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
    a.onfinish = done;
    setTimeout(function () { if (self.flying) done(); }, 900);
  }
  /* (4) photos develop like instant film the first time they come into view */
  initDevelop(el) {
    var pols = el.querySelectorAll('.pol');
    if (this.reduced() || !('IntersectionObserver' in window)) { pols.forEach(function (p) { p.classList.add('dev'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dev'); io.unobserve(e.target); } });
    }, { root: el, threshold: 0.45 });
    pols.forEach(function (p) { io.observe(p); });
    this.devIO = io;
  }
```
Music button on Chapter 3 phone:
```html
<button class="mus" style="left: 12px; bottom: calc(var(--sheeth, clamp(320px, 55.2cqh, 600px)) + 8px)" …>
```

## Image id → file (for reading reference/)
| id in reference/ (`/_blob/…`) | file |
|---|---|
| 461d82822b5a249a968a0ca76a5025d4 | photoshoot-01-large.webp |
| 24c7e04efaa34b0a457be552672c3ea3 | photoshoot-01-thumb.webp |
| 7b11f05074c078aad9e9eab37863a5cd | photoshoot-02-large.webp |
| a5ae2cf20a93ff5e073f1c34925d1084 | photoshoot-02-thumb.webp |
| 4dc2b412cca600d689c03a9e84f6ea37 | photoshoot-03-large.webp |
| 531266efeb372a3785f6ddd34e3e92e8 | photoshoot-03-thumb.webp |
| c9da3ec1a97e9ae922db3e6c2a21c886 | photoshoot-04-large.webp |
| d78d4d4f4b00156516a1ee5b9edce3c9 | photoshoot-04-thumb.webp |
| 37eaa40c16d2bf12506b15f59ed698e6 | photoshoot-05-large.webp |
| 1adb249d9ded668fae3f0b0cefc4da39 | photoshoot-05-thumb.webp |
| fcfc65ace0ed96fefbed5d8ba2b093a7 | photoshoot-06-large.webp |
| 793a8ea78f24a2fee5caf990a8bc86a1 | photoshoot-06-thumb.webp |
| 80771525031c783aec092b02082384af | photoshoot-07-large.webp |
| 411669bbfd74ff41b5d1ac651e07cc56 | photoshoot-07-thumb.webp |
| f3b0f09fb9c1d8dfa82e0ff9522dc327 | photoshoot-08-large.webp |
| 13c810008db7f565feb622c56ddcb6ff | photoshoot-08-thumb.webp |
| 552d7e35cbf3dbf893e2bbed9abae4e8 | photoshoot-09-large.webp |
| 9c28d2517393f903c2505873cbb813eb | photoshoot-09-thumb.webp |
| d05dc56f2f6960b60cbaef7b6abfde54 | photoshoot-10-large.webp |
| 3a1b8a4fdd34159eabc29fce9007add0 | photoshoot-10-thumb.webp |
| 949d516178771c46f5752bc2014192c5 | photoshoot-11-large.webp |
| d6d5840fb5c4fb32b683619d3f3fa56a | photoshoot-11-thumb.webp |
| 6c499418485175c25770667ecf4a6c36 | photoshoot-12-large.webp |
| 8245fc2f4611eea722ce193a5d675ec0 | photoshoot-12-thumb.webp |
| 5aae03c6685590db85ac9ce41709d167 | photoshoot-13-large.webp |
| ba4498955c702c8c4311f7a9890952b7 | photoshoot-13-thumb.webp |
| f6276dceb10b7eb4c8b41a242b249fc5 | photoshoot-15-large.webp |
| 552b5ca62120923e0243c8c889bef89b | photoshoot-15-thumb.webp |
| 83a2373076b7b20650aec8a125eefc22 | photoshoot-14-large.webp |
| e01333169f83b8dd785a01fb10724f6d | photoshoot-14-thumb.webp |
