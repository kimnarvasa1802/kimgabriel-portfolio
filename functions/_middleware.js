// Cloudflare Pages can't remove the project's pages.dev address, so send it permanently to the real domain.
// Only the exact production host: preview builds (hash.kimgabriel.pages.dev) stay reachable for checking changes.
const OLD_HOST = "kimgabriel.pages.dev";
const NEW_HOST = "portfolio.kimpose.com";

export function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname !== OLD_HOST) return next();
  url.hostname = NEW_HOST;
  return Response.redirect(url.toString(), 301);
}
