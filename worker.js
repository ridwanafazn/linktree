/**
 * Serves this static link-in-bio page under /links/* on the existing zone.
 * The root domain (/) is owned by the portofx-v2 Worker, so this Worker only
 * handles the /links path and strips the prefix before asking the assets
 * binding for a file.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // /links -> /links/
    if (url.pathname === '/links') {
      url.pathname = '/links/';
      return Response.redirect(url.toString(), 308);
    }

    if (!url.pathname.startsWith('/links/')) {
      return new Response('Not found', { status: 404 });
    }

    // /links/style.css -> /style.css
    url.pathname = url.pathname.slice('/links'.length) || '/';
    return env.ASSETS.fetch(new Request(url, request));
  },
};
