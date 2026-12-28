import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND = path.resolve(__dirname, "..");

// Mock localStorage for frontend utility unit tests
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
  clear: () => store.clear(),
};

const feAuth = await import(pathToFileURL(path.join(FRONTEND, "src", "utils", "auth.js")).href);

test("UNIT (Frontend): utils/auth handles token and user session lifecycle", () => {
  localStorage.clear();
  assert.equal(feAuth.isAuthenticated(), false);
  assert.equal(feAuth.getUser(), null);

  localStorage.setItem("token", "sample-jwt");
  localStorage.setItem("user", JSON.stringify({ role: "citizen", fullName: "Test Citizen" }));
  assert.equal(feAuth.isAuthenticated(), true);
  assert.equal(feAuth.getToken(), "sample-jwt");
  assert.deepEqual(feAuth.getUser(), { role: "citizen", fullName: "Test Citizen" });

  feAuth.logout();
  assert.equal(feAuth.isAuthenticated(), false);
  assert.equal(feAuth.getUser(), null);
});

test("SYSTEM (Frontend): production build artifacts exist in dist/", () => {
  const distIndex = path.join(FRONTEND, "dist", "index.html");
  assert.equal(fs.existsSync(distIndex), true, "Run 'npm run build' first so dist/index.html exists");
  const html = fs.readFileSync(distIndex, "utf8");
  assert.match(html, /<script[^>]+src="\/assets\/.*\.js"/);
  assert.match(html, /<link[^>]+href="\/assets\/.*\.css"/);
});

test("USABILITY (Frontend): HTML lang, viewport meta, and img alt attributes", () => {
  const indexHtml = fs.readFileSync(path.join(FRONTEND, "index.html"), "utf8");
  assert.match(indexHtml, /<html lang="en">/i);
  assert.match(indexHtml, /name="viewport"/i);

  const walk = (dir) => {
    let out = [];
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) out = out.concat(walk(full));
      else if (/\.jsx$/.test(ent.name)) out.push(full);
    }
    return out;
  };

  for (const file of walk(path.join(FRONTEND, "src"))) {
    const src = fs.readFileSync(file, "utf8");
    const imgs = src.match(/<img\b[^>]*>/g) || [];
    for (const img of imgs) {
      assert.match(img, /\balt=/, `Image missing alt attribute in ${path.basename(file)}`);
    }
  }
});
