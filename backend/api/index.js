import app from "../src/index.js";
import { createNodeHandler, readEnv } from "../src/lib/nodeAdapter.js";

// Single serverless function. vercel.json routes all /api/* requests here, and src/index.js
// determines the route, so the URL seen by the frontend remains unchanged.
export default createNodeHandler(app, readEnv);
