// Builds the site into the repository root (served by GitHub Pages) and
// pre-renders the page HTML so prices are visible without JavaScript.
import { build } from "vite";
import { rmSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const root = fileURLToPath(new URL("..", import.meta.url));
if (existsSync(root + "assets")) rmSync(root + "assets", { recursive: true });

await build({ root: here, logLevel: "warn" });
await build({ root: here, logLevel: "warn", build: { ssr: "src/entry-server.jsx", outDir: here + ".ssr", emptyOutDir: true } });

const { render } = await import(pathToFileURL(here + ".ssr/entry-server.js").href);
const html = readFileSync(root + "index.html", "utf8");
if (!html.includes("<!--app-html-->")) throw new Error("placeholder missing in built index.html");
writeFileSync(root + "index.html", html.replace("<!--app-html-->", render()));
rmSync(here + ".ssr", { recursive: true });
console.log("built index.html + assets/");
