import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function discoverHtml(dir, base = "") {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...discoverHtml(full, rel));
    } else if (entry.name.endsWith(".html")) {
      out.push(rel);
    }
  }
  return out.sort();
}

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || "/").split("?")[0];
      let filePath = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  const { chromium } = await import("playwright");
  const pages = discoverHtml(ROOT);
  console.log(`Discovered ${pages.length} HTML pages.`);

  const { server, port } = await startServer();
  const browser = await chromium.launch({ headless: true });
  const viewports = [320, 375, 390, 480, 768, 1024, 1280, 1440, 1920];
  let failures = 0;
  let combos = 0;

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    for (const rel of pages) {
      for (const width of viewports) {
        combos++;
        await page.setViewportSize({ width, height: 900 });
        const errors = [];
        const onPageError = (err) => errors.push(err.message);
        page.on("pageerror", onPageError);

        await page.goto(`http://127.0.0.1:${port}/${rel}`, { waitUntil: "domcontentloaded" });
        const check = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth + 1;
          const brokenImgs = Array.from(document.querySelectorAll("img"))
            .filter((img) => img.complete && img.naturalWidth === 0)
            .map((img) => img.getAttribute("src"));
          const hasViewport = Boolean(document.querySelector('meta[name="viewport"]'));
          return { overflow, brokenImgs, hasViewport };
        });

        page.off("pageerror", onPageError);

        if (check.overflow || check.brokenImgs.length > 0 || !check.hasViewport || errors.length > 0) {
          failures++;
          console.log(
            `FAIL | ${rel} @ ${width}px | overflow=${check.overflow} brokenImgs=${check.brokenImgs.length} viewport=${check.hasViewport} jsErrs=${errors.length}`
          );
        }
      }
    }

    console.log(`\nTested ${combos} page-viewport combinations. Failures: ${failures}`);
  } finally {
    await browser.close();
    server.close();
  }

  if (failures > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
