/* eslint-disable */
// Chapter 3 pre-birthday photoshoot: the photo list, the reveal date, and the clothesline behaviour
// shared by MilestonesMobile and MilestonesDesktop (HANDOFF-PHOTOSHOOT.md).
//
// The photo list lives here, not in src/scenes, on purpose: the scene loader preloads every /art/ file
// named in a scene's .jsx/.css before showing the chapter, and these 30 files (~2.3 MB) should load
// only when the clothesline is opened.

/* the order is final: photos 14 and 15 are swapped compared with the file numbers. ar = width / height */
export const PHOTOSHOOT = [
  { large: '/art/photoshoot/photoshoot-01-large.webp', thumb: '/art/photoshoot/photoshoot-01-thumb.webp', ar: 1.4996 },
  { large: '/art/photoshoot/photoshoot-02-large.webp', thumb: '/art/photoshoot/photoshoot-02-thumb.webp', ar: 0.6475 },
  { large: '/art/photoshoot/photoshoot-03-large.webp', thumb: '/art/photoshoot/photoshoot-03-thumb.webp', ar: 0.7506 },
  { large: '/art/photoshoot/photoshoot-04-large.webp', thumb: '/art/photoshoot/photoshoot-04-thumb.webp', ar: 1.4886 },
  { large: '/art/photoshoot/photoshoot-05-large.webp', thumb: '/art/photoshoot/photoshoot-05-thumb.webp', ar: 0.6664 },
  { large: '/art/photoshoot/photoshoot-06-large.webp', thumb: '/art/photoshoot/photoshoot-06-thumb.webp', ar: 1.4681 },
  { large: '/art/photoshoot/photoshoot-07-large.webp', thumb: '/art/photoshoot/photoshoot-07-thumb.webp', ar: 0.7742 },
  { large: '/art/photoshoot/photoshoot-08-large.webp', thumb: '/art/photoshoot/photoshoot-08-thumb.webp', ar: 0.6664 },
  { large: '/art/photoshoot/photoshoot-09-large.webp', thumb: '/art/photoshoot/photoshoot-09-thumb.webp', ar: 0.6664 },
  { large: '/art/photoshoot/photoshoot-10-large.webp', thumb: '/art/photoshoot/photoshoot-10-thumb.webp', ar: 0.6758 },
  { large: '/art/photoshoot/photoshoot-11-large.webp', thumb: '/art/photoshoot/photoshoot-11-thumb.webp', ar: 1.3714 },
  { large: '/art/photoshoot/photoshoot-12-large.webp', thumb: '/art/photoshoot/photoshoot-12-thumb.webp', ar: 1.4996 },
  { large: '/art/photoshoot/photoshoot-13-large.webp', thumb: '/art/photoshoot/photoshoot-13-thumb.webp', ar: 1.4697 },
  { large: '/art/photoshoot/photoshoot-15-large.webp', thumb: '/art/photoshoot/photoshoot-15-thumb.webp', ar: 1.4760 },
  { large: '/art/photoshoot/photoshoot-14-large.webp', thumb: '/art/photoshoot/photoshoot-14-thumb.webp', ar: 0.7207 },
].map(function (p) { return { src: p.large, thumb: p.thumb, ar: p.ar, caption: '' }; });

/* reveal day: photos stay behind "Coming soon" until midnight Philippine time (UTC+8) on this date */
export const PHOTOS_REVEAL_ON = '2026-12-07';

/* testing only: in `npm run dev`, add ?previewPhotos to the URL to see the photos before the reveal.
   Always off in a production build. */
export function previewPhotos() {
  if (!import.meta.env.DEV) return false;
  try { return new URLSearchParams(window.location.search).has('previewPhotos'); } catch (e) { return false; }
}

export function revealAt() {
  var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(PHOTOS_REVEAL_ON);
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], -8, 0, 0) : 0;
}

/* what the gallery shows right now: the photos, or the "Coming soon" card with its date and countdown chip */
export function revealInfo(photoshoot) {
  var at = revealAt(), nowT = Date.now(), revealed = previewPhotos() || nowT >= at;
  var hasPhotos = revealed && photoshoot.some(function (p) { return !!p.src; });
  var rmn = new Date(nowT + 8 * 3600000), rdt = new Date(at + 8 * 3600000);
  var rdays = Math.round((Date.UTC(rdt.getUTCFullYear(), rdt.getUTCMonth(), rdt.getUTCDate()) - Date.UTC(rmn.getUTCFullYear(), rmn.getUTCMonth(), rmn.getUTCDate())) / 86400000);
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return {
    hasPhotos: hasPhotos,
    revealLabel: MONTHS[rdt.getUTCMonth()] + ' ' + rdt.getUTCDate(),
    soonChip: rdays > 1 ? rdays + ' days to go' : rdays === 1 ? 'Unveiling tomorrow!' : 'Unveiling today!'
  };
}

/* per-photo values for the clothesline and the enlarged view */
export function photoItems(self, photoshoot) {
  var tilts = [-3, 2.2, -1.4, 3, -2.4, 1.6, -2, 2.6];
  return photoshoot.map(function (p, i) {
    return { num: i + 1, src: p.src, thumb: p.thumb || p.src, hasSrc: !!p.src, noSrc: !p.src, caption: p.caption || '', alt: p.caption || ('Pre-birthday photo ' + (i + 1) + ' of Dylan'),
      label: String(i + 1), itemStyle: '--ar: ' + (p.ar || 0.75), hangStyle: '--tilt: ' + tilts[i % tilts.length] + 'deg; animation-delay: -' + ((i * 0.7) % 4.4).toFixed(2) + 's',
      polStyle: '--d: ' + (0.15 + i * 0.07).toFixed(2) + 's',
      idx: i, arStyle: '--ar: ' + (p.ar || 0.75),
      open: function (e) { self.openPhoto(i, e && e.currentTarget); } };
  });
}

/* methods mixed into both Chapter 3 scene classes (they expect this.root, this.state.lb, setState) */
export const clotheslineMethods = {
  /* clothesline: drag with the mouse or use the mouse wheel to scroll it sideways; the desktop arrows hide at either end */
  initLine(el) {
    if (!el || el.clInit) return; el.clInit = true;
    var self = this;
    this.initDevelop(el);
    var down = null, moved = false;
    var ends = function () {
      var wrap = el.parentNode; if (!wrap || !el.clientWidth) return;
      var max = el.scrollWidth - el.clientWidth;
      wrap.setAttribute('data-atstart', el.scrollLeft <= 4 ? '1' : '0');
      wrap.setAttribute('data-atend', el.scrollLeft >= max - 4 ? '1' : '0');
    };
    el.addEventListener('scroll', ends, { passive: true });
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(ends); ro.observe(el); this.lineRO = ro; }
    el.querySelectorAll('img').forEach(function (im) { im.addEventListener('load', ends); });
    setTimeout(ends, 50); setTimeout(ends, 900);
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && el.scrollWidth > el.clientWidth) { el.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = { x: e.clientX, left: el.scrollLeft }; moved = false;
    });
    // the move/up listeners live on window, so remove them when the scene goes away
    if (this.lineOff) this.lineOff();
    var onMove = function (e) {
      if (!down) return; var dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; el.classList.add('drag'); }
      if (moved) el.scrollLeft = down.left - dx;
    };
    var onUp = function () { if (!down) return; down = null; el.classList.remove('drag'); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    this.lineOff = function () { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); if (self.lineRO) self.lineRO.disconnect(); self.lineOff = null; };
    // a real drag shouldn't also open a photo; a plain click still does
    el.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } moved = false; }, true);
  },
  polAt(i) { return this.root ? this.root.querySelector('.pol[data-i="' + i + '"]') : null; },
  /* unpeg & fly: the tapped polaroid pops off its peg and flies to the centre; closing flies it back and the peg clips it again */
  openPhoto(i, src) {
    var r = this.root;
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
  },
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
  },
  /* photos develop like instant film the first time they come into view */
  initDevelop(el) {
    var pols = el.querySelectorAll('.pol');
    if (this.reduced() || !('IntersectionObserver' in window)) { pols.forEach(function (p) { p.classList.add('dev'); }); return; }
    if (this.devIO) this.devIO.disconnect();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('dev'); io.unobserve(e.target); } });
    }, { root: el, threshold: 0.45 });
    pols.forEach(function (p) { io.observe(p); });
    this.devIO = io;
  },
  initGallery() {
    var self = this;
    // flip from "Coming soon" to the photos on its own at midnight, if the page is open then
    if (Date.now() < revealAt()) this.revTimer = setInterval(function () { if (Date.now() >= revealAt()) { clearInterval(self.revTimer); self.forceUpdate(); } }, 30000);
    // arrow keys and Escape for the enlarged photo
    this.onKey = function (e) {
      if (self.state.lb === null || self.state.lb === undefined) return;
      var n = self.photoCountNow || 1;
      if (e.key === 'ArrowRight') self.setState({ lb: (self.state.lb + 1) % n });
      else if (e.key === 'ArrowLeft') self.setState({ lb: (self.state.lb - 1 + n) % n });
      else if (e.key === 'Escape') self.closePhoto();
    };
    document.addEventListener('keydown', this.onKey);
  },
  stopGallery() {
    clearInterval(this.revTimer);
    if (this.onKey) document.removeEventListener('keydown', this.onKey);
    if (this.devIO) this.devIO.disconnect();
    if (this.lineOff) this.lineOff();
  }
};
