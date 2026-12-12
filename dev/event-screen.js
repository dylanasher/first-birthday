// Serve the party QR sign (public/event-screen/index.html) at /event-screen/ in `npm run dev` and
// `npm run preview`, the same as GitHub Pages does. Without this the app would take over that URL.
export default function eventScreen() {
  const route = (req, res, next) => {
    const m = /^\/event-screen\/?(\?.*)?$/.exec(req.url || '');
    if (!m) return next();
    if (!req.url.startsWith('/event-screen/')) {
      // relative image paths in the page need the trailing slash
      res.statusCode = 301;
      res.setHeader('Location', '/event-screen/' + (m[1] || ''));
      return res.end();
    }
    req.url = '/event-screen/index.html' + (m[1] || '');
    next();
  };
  return {
    name: 'event-screen',
    configureServer(server) { server.middlewares.use(route); },
    configurePreviewServer(server) { server.middlewares.use(route); },
  };
}
