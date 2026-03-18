export default {
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const target = "https://api.telegram.org" + url.pathname + url.search;

      const response = await fetch(target, {
        method: request.method,
        headers: request.headers,
        body: request.body
      });

      return new Response(response.body, {
        status: response.status,
        headers: response.headers
      });

    } catch (e) {
      return new Response("Error: " + e.message, { status: 500 });
    }
  }
};
