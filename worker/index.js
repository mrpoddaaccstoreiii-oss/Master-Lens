const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders }
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
    if (request.method !== "GET" || url.pathname !== "/api/pixabay") {
      return json({ error: "Not found" }, 404);
    }
    if (!env.PIXABAY_API_KEY) return json({ error: "Pixabay API is not configured" }, 503);

    const query = (url.searchParams.get("q") || "").trim().slice(0, 100);
    const type = url.searchParams.get("type") === "video" ? "video" : "image";
    const page = Math.max(1, Math.min(100, Number(url.searchParams.get("page")) || 1));
    const perPage = Math.max(3, Math.min(50, Number(url.searchParams.get("per_page")) || 24));
    if (!query) return json({ error: "Search query is required" }, 400);

    const cache = caches.default;
    const cacheUrl = new URL(request.url);
    cacheUrl.searchParams.set("q", query.toLowerCase());
    const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });
    const cached = await cache.match(cacheKey);
    if (cached) {
      const headers = new Headers(cached.headers);
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("X-Master-Lens-Cache", "HIT");
      return new Response(cached.body, { status: cached.status, headers });
    }

    const endpoint = type === "video"
      ? "https://pixabay.com/api/videos/"
      : "https://pixabay.com/api/";
    const apiUrl = new URL(endpoint);
    apiUrl.searchParams.set("key", env.PIXABAY_API_KEY);
    apiUrl.searchParams.set("q", query);
    apiUrl.searchParams.set("page", String(page));
    apiUrl.searchParams.set("per_page", String(perPage));
    apiUrl.searchParams.set("safesearch", "true");
    if (type === "image") apiUrl.searchParams.set("image_type", "all");

    try {
      const upstream = await fetch(apiUrl.toString(), {
        headers: { "Accept": "application/json" },
        cf: { cacheTtl: 86400, cacheEverything: true }
      });
      if (!upstream.ok) return json({ error: "Pixabay search failed", status: upstream.status }, upstream.status === 429 ? 429 : 502);
      const data = await upstream.json();
      const response = json({
        total: data.total || 0,
        totalHits: data.totalHits || 0,
        hits: data.hits || [],
        type,
        page
      });
      const cacheResponse = new Response(response.clone().body, {
        status: response.status,
        headers: { ...Object.fromEntries(response.headers), "Cache-Control": "public, max-age=86400" }
      });
      ctx.waitUntil(cache.put(cacheKey, cacheResponse));
      return response;
    } catch {
      return json({ error: "Unable to reach Pixabay right now" }, 502);
    }
  }
};
