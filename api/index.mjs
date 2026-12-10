import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const app = require("../server/dist/vercel.cjs");

export default app;
