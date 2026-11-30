# RSVP form: "RSVPs are closed" state — handoff

Once the RSVP deadline has passed (end of **November 30, 2026**, Philippine time), the RSVP tab in Chapter 6 shows a closed card instead of the form, on phone and desktop. The countdown and the "Leave a wish" tab are unchanged and stay open.

This builds on the earlier **rsvp-deadline-handoff** (the moonlight-path strip and its `rsvpStrip()` logic). Apply that one first if it isn't in your codebase yet.

## Prompt to give your codebase / coding assistant

```
In Chapter 6 (RSVP + Countdown + Wishes), add a "RSVPs are closed" state to the RSVP tab, on both phone and desktop. Follow HANDOFF-RSVP-CLOSED.md exactly:
1. Compute rsvpClosed = now > end of the deadline day (2026-11-30 23:59:59 Asia/Manila, UTC+8), using the same deadline logic as the existing deadline strip (see "Logic").
2. When rsvpClosed is true and the RSVP tab is selected, hide the RSVP form AND the "thank you / change my reply" confirmation, and show the closed card from "Markup" instead. When false, nothing changes.
3. Add the CSS from "CSS" (phone values for the phone layout, desktop values for desktop). The card reuses the existing deadline-strip classes (.rb, .rbtop, .rbt, .rbl, .rbtrack, .rbfill, .rbdot, .rbends) and the existing .donet, .p and .send styles.
4. The "Leave a wish for Dylan" button switches to the "Leave a wish" tab (same action as clicking that tab).
5. Give the card the same entrance animation class as the other panel rows.
6. Keep the countdown, the tabs and the wishes form exactly as they are. Recheck rsvpClosed on each re-render (the page already re-renders every second for the countdown), so it flips on its own at midnight.
reference/ch6-phone.dc.html and reference/ch6-desktop.dc.html are the approved pages, if anything is unclear.
```

## Markup
```html
<div class="closed panel">
<div class="env a" aria-hidden="true"><svg viewBox="0 0 86 62"><rect x="2" y="2" width="82" height="58" rx="7" fill="#FFF7E3" stroke="#D9B867" style="stroke-width: 2"></rect><path d="M4 6 L43 36 L82 6" fill="none" stroke="#D9B867" style="stroke-width: 2; stroke-linejoin: round"></path><path d="M4 58 L32 30 M82 58 L54 30" fill="none" stroke="#E8D3A0" style="stroke-width: 1.6"></path></svg><span class="wax">D</span><i class="tw t1"></i><i class="tw t2"></i><i class="tw t3"></i></div>
<p class="donet a">RSVPs are closed</p>
<p class="p a">Thank you to everyone who replied! We're counting down the days until we celebrate Dylan together on December 13.</p>
<div class="rb rbdone a" role="note" aria-label="RSVPs closed on Nov 30. Thank you to everyone who replied.">
<div class="rbtop"><p class="rbt">Replies closed Nov 30</p><p class="rbl">See you soon</p></div>
<div class="rbtrack" aria-hidden="true"><span class="rbfill"></span><span class="rbdot"></span></div>
<div class="rbends" aria-hidden="true"><span>Invites sent</span><span>RSVP closed</span></div>
</div>
<button class="send a" type="button" data-action="show-wish">Leave a wish for Dylan <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" style="stroke-width: 2; stroke-linecap: round; stroke-linejoin: round"><path d="M12 3 L14.2 9 L20.5 9.3 L15.5 13.2 L17.3 19.5 L12 15.8 L6.7 19.5 L8.5 13.2 L3.5 9.3 L9.8 9 Z"></path></svg></button>
<p class="cnote a">Need to change your reply? Please message <b>Dave or Alyana</b> directly.</p>
</div>
```

## CSS — phone
```css
/* RSVP closed: once the deadline has passed, the form turns into a sealed-envelope card; wishes stay open */
.closed{display:flex;flex-direction:column;align-items:center;text-align:center;padding:6px 4px 4px}
.env{position:relative;width:86px;height:62px;margin-top:4px;filter:drop-shadow(0 8px 14px rgba(31,44,107,.25))}
.env svg{display:block;width:100%;height:100%}
.env .wax{position:absolute;left:50%;top:56%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F9E39A,#E0B84A 55%,#B88A22);box-shadow:0 2px 6px rgba(0,0,0,.3),inset 0 0 0 2.5px rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;color:#5A3E07;font-family:'IM Fell English',Georgia,serif;font-size:15px;line-height:1}
.env .tw{position:absolute;width:6px;height:6px;border-radius:50%;background:#F7D873;box-shadow:0 0 8px 2px rgba(247,216,115,.8);animation:envtw 2.6s ease-in-out infinite}
.env .tw.t1{left:-10px;top:6px}.env .tw.t2{right:-8px;top:-4px;animation-delay:-.9s}.env .tw.t3{right:-14px;bottom:10px;width:4px;height:4px;animation-delay:-1.7s}
@keyframes envtw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}
.closed .donet{margin-top:10px}
.closed .rb{box-sizing:border-box;width:100%;margin-top:14px;text-align:left}
.rbdone .rbfill{width:100%}
.rbdone .rbdot{left:calc(100% - 4px);animation:none;box-shadow:0 0 12px 3px rgba(247,216,115,.6)}
.cnote{margin:12px 0 0;font-size:12.5px;line-height:1.5;color:#5A5F86}
.cnote b{color:#2B3260}
@media (prefers-reduced-motion: reduce){.env .tw{animation:none;opacity:.8}}
```

## CSS — desktop (about 12% larger)
```css
/* RSVP closed: once the deadline has passed, the form turns into a sealed-envelope card; wishes stay open */
.closed{display:flex;flex-direction:column;align-items:center;text-align:center;padding:6px 4px 4px}
.env{position:relative;width:96px;height:69px;margin-top:4px;filter:drop-shadow(0 8px 14px rgba(31,44,107,.25))}
.env svg{display:block;width:100%;height:100%}
.env .wax{position:absolute;left:50%;top:56%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F9E39A,#E0B84A 55%,#B88A22);box-shadow:0 2px 6px rgba(0,0,0,.3),inset 0 0 0 2.5px rgba(255,255,255,.28);display:flex;align-items:center;justify-content:center;color:#5A3E07;font-family:'IM Fell English',Georgia,serif;font-size:17px;line-height:1}
.env .tw{position:absolute;width:7px;height:7px;border-radius:50%;background:#F7D873;box-shadow:0 0 8px 2px rgba(247,216,115,.8);animation:envtw 2.6s ease-in-out infinite}
.env .tw.t1{left:-10px;top:6px}.env .tw.t2{right:-8px;top:-4px;animation-delay:-.9s}.env .tw.t3{right:-14px;bottom:10px;width:4px;height:4px;animation-delay:-1.7s}
@keyframes envtw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}
.closed .donet{margin-top:10px}
.closed .rb{box-sizing:border-box;width:100%;margin-top:14px;text-align:left}
.rbdone .rbfill{width:100%}
.rbdone .rbdot{left:calc(100% - 4px);animation:none;box-shadow:0 0 12px 3px rgba(247,216,115,.6)}
.cnote{margin:12px 0 0;font-size:14.0px;line-height:1.5;color:#5A5F86}
.cnote b{color:#2B3260}
@media (prefers-reduced-motion: reduce){.env .tw{animation:none;opacity:.8}}
```

## Logic
```js
// extends rsvpStrip() from the deadline handoff
const end = Date.UTC(2026, 10, 30, 15, 59, 59);   // Nov 30, 23:59:59 in Manila (UTC+8)
const rsvpClosed = Date.now() > end;

// which RSVP panel to show
const showRsvpForm   = tab === 'rsvp' && !sent && !rsvpClosed;
const showRsvpDone   = tab === 'rsvp' &&  sent && !rsvpClosed;
const showRsvpClosed = tab === 'rsvp' && rsvpClosed;

// accessible label on the closed strip
const aria = rsvpClosed
  ? 'RSVPs closed on Nov 30. Thank you to everyone who replied.'
  : 'Please reply by Nov 30, ' + daysLeftText;
```

## Copy
- Title: **RSVPs are closed**
- Text: Thank you to everyone who replied! We're counting down the days until we celebrate Dylan together on December 13.
- Strip: "Replies closed Nov 30" · "See you soon" · ends "Invites sent" / "RSVP closed"
- Button: Leave a wish for Dylan
- Note: Need to change your reply? Please message **Dave or Alyana** directly.
