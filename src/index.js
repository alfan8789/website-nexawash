export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Keep the custom domain as the only public canonical host.
    if (url.hostname.endsWith(".workers.dev")) {
      url.hostname = "sakacarwash.biz.id";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  }
};
