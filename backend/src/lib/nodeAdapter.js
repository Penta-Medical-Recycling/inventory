// Bridge between a Node-style handler (req, res) and the app, which uses
// standard Request/Response objects. Used by api/index.js (Vercel) and dev/server.js (local).

// Vercel already parses the request body into req.body; on the local server, the stream must be read manually.
async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string" || Buffer.isBuffer(req.body)) return req.body;
    return JSON.stringify(req.body);
  }
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return chunks.length ? Buffer.concat(chunks) : undefined;
}

export function createNodeHandler(app, getEnv) {
  return async function handler(req, res) {
    try {
      const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
      url.searchParams.delete("...path"); 

      const headers = new Headers();
      for (const [name, value] of Object.entries(req.headers)) {
        if (["host", "content-length", "connection"].includes(name)) continue;
        headers.set(name, Array.isArray(value) ? value.join(", ") : value);
      }

      const hasBody = !["GET", "HEAD"].includes(req.method);
      const request = new Request(url, {
        method: req.method,
        headers,
        body: hasBody ? await readBody(req) : undefined,
      });

      const response = await app.fetch(request, getEnv(), {});

      res.statusCode = response.status;
      response.headers.forEach((value, name) => res.setHeader(name, value));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (error) {
      // app.fetch already handles its own errors; this only handles errors thrown by the adapter.
      console.error("Adapter error:", error);
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ error: "Internal server error" }));
    }
  };
}

// Environment variables read by the backend.
export const readEnv = () => ({
  AIRTABLE_API_URL: process.env.AIRTABLE_API_URL,
  AIRTABLE_BASE_ID: process.env.AIRTABLE_BASE_ID,
  AIRTABLE_API_KEY: process.env.AIRTABLE_API_KEY,
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS,
});
