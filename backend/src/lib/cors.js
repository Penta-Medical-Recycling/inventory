// Reads ALLOWED_ORIGINS (comma-separated). Handles quotes, whitespace, and trailing "/",
// which are common mistakes that previously caused origin mismatches.
function parseAllowedOrigins(value) {
  return (value || "")
    .split(",")
    .map((origin) => origin.trim().replace(/^["']|["']$/g, "").replace(/\/+$/, ""))
    .filter(Boolean);
}

// Returns CORS headers based on the origin making the request.
// An origin is only allowed if it is included in the ALLOWED_ORIGINS list.
export function getCorsHeaders(request, env) {
  const allowed = parseAllowedOrigins(env.ALLOWED_ORIGINS);
  const origin = request.headers.get("Origin");

  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    // Returns the headers requested by the browser during the preflight request.
    "Access-Control-Allow-Headers":
      request.headers.get("Access-Control-Request-Headers") || "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };

  if (origin && allowed.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

// Copies a response and adds the CORS headers to it.
export function withCors(response, corsHeaders) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(corsHeaders)) {
    headers.set(key, value);
  }
  return new Response(response.body, { status: response.status, headers });
}
