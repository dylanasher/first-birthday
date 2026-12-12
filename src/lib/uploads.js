// Guest photo & video uploads (Chapter 8 "Share your moments" card). See handoff/HANDOFF-GUEST-UPLOADS.md.
// The link opens the Apps Script upload page, which only lets guests ADD files to the Drive folder.
// Leave it empty ('') to show "The upload link opens on party day." instead of the button and QR code.
import qrcode from 'qrcode-generator';

export const UPLOAD_URL = 'https://script.google.com/macros/s/AKfycbx3W7m04_yn_9-RBrLpypRotOi3_wNxhIiIc8IRep3IsmtZykb21i_or6kbXe6NFPk-PA/exec';

/** The party QR sign (public/event-screen/). The Chapter 8 button opens it. */
export const EVENT_SCREEN_URL = import.meta.env.BASE_URL + 'event-screen/';

export const hasUpload = /^https:\/\//.test(UPLOAD_URL);

let cache = null;
/** The QR code for UPLOAD_URL as one SVG path (a 1×1 square per dark module) and its module count. */
export function uploadQr() {
  if (cache) return cache;
  const q = qrcode(0, 'M');
  q.addData(UPLOAD_URL);
  q.make();
  const n = q.getModuleCount();
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += 'M' + x + ' ' + y + 'h1v1h-1z';
  cache = { n, path: d };
  return cache;
}
