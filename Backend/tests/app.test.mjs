import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKEND = path.resolve(__dirname, "..");
const FRONTEND = path.resolve(BACKEND, "..", "Frontend", "client");
const toURL = (p) => pathToFileURL(p).href;

// Ensure fallback AI mode for deterministic unit/integration tests
delete process.env.GEMINI_API_KEY;
process.env.JWT_SECRET = process.env.JWT_SECRET || "test-secret-for-unit-suite";

// Load backend modules
const gemini = await import(toURL(path.join(BACKEND, "utils", "gemini.js")));
const { default: User } = await import(toURL(path.join(BACKEND, "models", "User.js")));
const { default: Complaint } = await import(toURL(path.join(BACKEND, "models", "Complaint.js")));
const { protect, authorize } = await import(toURL(path.join(BACKEND, "middleware", "authmiddleware.js")));
const { default: app } = await import(toURL(path.join(BACKEND, "app.js")));
const jwt = (await import(toURL(path.join(BACKEND, "node_modules", "jsonwebtoken", "index.js")))).default;
const bcrypt = (await import(toURL(path.join(BACKEND, "node_modules", "bcryptjs", "index.js")))).default;
const mongoose = (await import(toURL(path.join(BACKEND, "node_modules", "mongoose", "index.js")))).default;

// Load frontend auth util (mock localStorage)
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
  clear: () => store.clear(),
};
const feAuth = await import(toURL(path.join(FRONTEND, "src", "utils", "auth.js")));

// ==================== 1. UNIT TESTS ====================
test("UNIT: detectEmergencyHeuristic detects electrical, civil, gas, and water hazards", () => {
  const elec = gemini.detectEmergencyHeuristic({ title: "Live wire hanging", description: "Near school" });
  assert.equal(elec.isEmergency, true);
  assert.equal(elec.priority, "High");
  assert.equal(elec.category, "Electricity");

  const civil = gemini.detectEmergencyHeuristic({ title: "Open manhole on road", description: "" });
  assert.equal(civil.isEmergency, true);
  assert.equal(civil.department, "Public Works Department (PWD)");

  const gas = gemini.detectEmergencyHeuristic({ title: "Gas leak near market", description: "" });
  assert.equal(gas.isEmergency, true);
  assert.equal(gas.category, "Public Safety");

  const water = gemini.detectEmergencyHeuristic({ title: "Water main burst flooding street", description: "" });
  assert.equal(water.isEmergency, true);
  assert.equal(water.category, "Water Supply");

  const normal = gemini.detectEmergencyHeuristic({ title: "Street light dim", description: "Flickering at night" });
  assert.equal(normal.isEmergency, false);
});

test("UNIT: analyzeComplaintAI fallback classifies potholes, sanitation, and emergencies", async () => {
  const pothole = await gemini.analyzeComplaintAI({ title: "Big pothole", description: "Main street", address: "MG Road" });
  assert.equal(pothole.category, "Road & Transport");
  assert.equal(pothole.department, "Public Works Department (PWD)");
  assert.equal(pothole.isEmergency, false);

  const emergency = await gemini.analyzeComplaintAI({ title: "Sparking transformer", description: "Fire risk", address: "Block A" });
  assert.equal(emergency.isEmergency, true);
  assert.equal(emergency.priority, "High");
});

test("UNIT: chatWithAssistant fallback responds by domain keyword", async () => {
  const res = await gemini.chatWithAssistant([{ sender: "user", message: "There is uncollected garbage outside" }]);
  assert.match(res, /Sanitation/i);
  const resDefault = await gemini.chatWithAssistant([{ sender: "user", message: "Hello" }]);
  assert.match(resDefault, /AI Grievance Assistant/i);
});

test("UNIT: User schema defaults, role enum, and email normalization", () => {
  const u = new User({
    fullName: "  Test User  ",
    email: "TEST@EXAMPLE.COM",
    phone: "9999999999",
    password: "hashedpassword",
  });
  assert.equal(u.validateSync(), undefined);
  assert.equal(u.fullName, "Test User");
  assert.equal(u.email, "test@example.com");
  assert.equal(u.role, "citizen");
  assert.equal(u.isActive, true);
  assert.equal(u.preferences.language, "English");

  const badRole = new User({ fullName: "X", email: "x@y.com", phone: "123", password: "pw", role: "superadmin" });
  assert.ok(badRole.validateSync()?.errors?.role);
});

test("UNIT: Complaint schema validates required fields, enums, and defaults", () => {
  const valid = new Complaint({
    citizen: new mongoose.Types.ObjectId(),
    category: "Water Supply",
    title: "Pipe leak",
    description: "Continuous leak near gate",
  });
  assert.equal(valid.validateSync(), undefined);
  assert.equal(valid.status, "Pending");
  assert.equal(valid.priority, "Medium");
  assert.equal(valid.isEmergency, false);

  const invalid = new Complaint({ title: "Missing fields" });
  const errs = invalid.validateSync()?.errors || {};
  assert.ok(errs.citizen && errs.category && errs.description);

  const badStatus = new Complaint({
    citizen: new mongoose.Types.ObjectId(),
    category: "Road",
    title: "T",
    description: "D",
    status: "Closed",
  });
  assert.ok(badStatus.validateSync()?.errors?.status);
});

test("UNIT: Complaint schema registers pre-save hook for CMP-ID and resolvedAt", () => {
  const saveHooks = Complaint.schema.s.hooks._pres.get("save") || [];
  assert.ok(saveHooks.length >= 1, "Complaint schema must register pre-save hook");
  const c = new Complaint({
    citizen: new mongoose.Types.ObjectId(),
    category: "Road",
    title: "Pothole",
    description: "Deep pothole",
    status: "Resolved",
  });
  assert.equal(c.isModified("status"), true);
  assert.equal(c.validateSync(), undefined);
});

test("UNIT: authmiddleware protect rejects missing & invalid tokens and authorize enforces role", async () => {
  const makeRes = () => ({
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(data) { this.body = data; return this; },
  });

  let res = makeRes();
  let nextCalled = false;
  await protect({ headers: {} }, res, () => { nextCalled = true; });
  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);

  res = makeRes();
  await protect({ headers: { authorization: "Bearer bad.token.here" } }, res, () => { nextCalled = true; });
  assert.equal(res.statusCode, 401);

  res = makeRes();
  authorize("admin")({ user: { role: "citizen" } }, res, () => { nextCalled = true; });
  assert.equal(res.statusCode, 403);
  assert.equal(nextCalled, false);

  res = makeRes();
  authorize("admin", "officer")({ user: { role: "officer" } }, res, () => { nextCalled = true; });
  assert.equal(nextCalled, true);
});

test("UNIT: frontend utils/auth handles token and user session lifecycle", () => {
  localStorage.clear();
  assert.equal(feAuth.isAuthenticated(), false);
  assert.equal(feAuth.getUser(), null);

  localStorage.setItem("token", "abc");
  localStorage.setItem("user", JSON.stringify({ role: "citizen", fullName: "A" }));
  assert.equal(feAuth.isAuthenticated(), true);
  assert.equal(feAuth.getToken(), "abc");
  assert.deepEqual(feAuth.getUser(), { role: "citizen", fullName: "A" });

  feAuth.logout();
  assert.equal(feAuth.isAuthenticated(), false);
  assert.equal(feAuth.getUser(), null);
});

// ==================== 2. INTEGRATION TESTS (Express HTTP) ====================
test("INTEGRATION: Express HTTP API endpoints, security headers, auth, RBAC, and DB-mocked flows", async (t) => {
  const server = http.createServer(app);
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;
  t.after(() => new Promise((r) => server.close(r)));

  const rootRes = await fetch(`${base}/`);
  assert.equal(rootRes.status, 200);
  assert.equal(rootRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(rootRes.headers.get("x-frame-options"), "DENY");
  const rootBody = await rootRes.json();
  assert.equal(rootBody.success, true);

  const netHealth = await fetch(`${base}/api/network/health`);
  assert.equal(netHealth.status, 200);
  assert.ok(netHealth.headers.get("ratelimit-limit"), "RateLimit-Limit header present");

  const netPing = await fetch(`${base}/api/network/ping`);
  assert.equal(netPing.status, 200);

  for (const ep of ["/api/complaints/my", "/api/admin/dashboard", "/api/officer/dashboard", "/api/notifications"]) {
    const r = await fetch(`${base}${ep}`);
    assert.equal(r.status, 401, `${ep} should return 401 without token`);
  }

  const origUserFindById = User.findById;
  const origUserFindOne = User.findOne;
  const origUserCreate = User.create;
  const origComplaintFindOne = Complaint.findOne;
  const origComplaintFindById = Complaint.findById;
  const origComplaintFind = Complaint.find;

  const citizenId = new mongoose.Types.ObjectId();
  const mockUsers = {
    [citizenId.toString()]: { _id: citizenId, role: "citizen", fullName: "Citizen One", email: "c@test.com", password: await bcrypt.hash("Pass@123", 4) },
  };

  User.findById = (id) => ({ select: async () => mockUsers[id?.toString()] || null });
  User.findOne = async ({ email, $or }) => {
    const targetEmail = email || $or?.[0]?.email;
    const found = Object.values(mockUsers).find((u) => u.email === targetEmail);
    return found ? { ...found, toObject() { return { ...this }; } } : null;
  };
  Complaint.find = () => ({ sort() { return this; }, limit() { return this; }, select() { return this; }, lean: async () => [], then(r) { r([]); } });

  const citizenToken = jwt.sign({ id: citizenId, role: "citizen" }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const adminAttempt = await fetch(`${base}/api/admin/dashboard`, { headers: { Authorization: `Bearer ${citizenToken}` } });
  assert.equal(adminAttempt.status, 403);
  const officerAttempt = await fetch(`${base}/api/officer/dashboard`, { headers: { Authorization: `Bearer ${citizenToken}` } });
  assert.equal(officerAttempt.status, 403);

  const badLogin = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "c@test.com", password: "wrong" }),
  });
  assert.equal(badLogin.status, 400);

  const okLogin = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "c@test.com", password: "Pass@123" }),
  });
  assert.equal(okLogin.status, 200);
  const loginData = await okLogin.json();
  assert.ok(loginData.token);
  assert.equal(loginData.user.password, undefined);

  User.create = async (doc) => ({ ...doc, _id: new mongoose.Types.ObjectId(), toObject() { return { ...doc }; } });
  const regRes = await fetch(`${base}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName: "Citizen Two", email: "c2@test.com", phone: "8888888888", password: "Pass@123" }),
  });
  assert.equal(regRes.status, 201);

  Complaint.findOne = () => ({ populate() { return this; }, then(resolve) { resolve(null); } });
  const trackMiss = await fetch(`${base}/api/complaints/track/CMP-000000`);
  assert.equal(trackMiss.status, 404);

  const aiRes = await fetch(`${base}/api/ai/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${citizenToken}` },
    body: JSON.stringify({ title: "Broken live electric wire", description: "Hanging on road", address: "Park St" }),
  });
  assert.equal(aiRes.status, 200);
  const aiBody = await aiRes.json();
  assert.equal(aiBody.analysis.isEmergency, true);
  assert.equal(aiBody.analysis.priority, "High");

  User.findById = origUserFindById;
  User.findOne = origUserFindOne;
  User.create = origUserCreate;
  Complaint.findOne = origComplaintFindOne;
  Complaint.findById = origComplaintFindById;
  Complaint.find = origComplaintFind;
});

// ==================== 3. SYSTEM TESTS ====================
test("SYSTEM: Frontend production build artifacts exist and are valid", () => {
  const distIndex = path.join(FRONTEND, "dist", "index.html");
  assert.equal(fs.existsSync(distIndex), true, "dist/index.html must exist after vite build");
  const html = fs.readFileSync(distIndex, "utf8");
  assert.match(html, /<script[^>]+src="\/assets\/.*\.js"/);
  assert.match(html, /<link[^>]+href="\/assets\/.*\.css"/);
});

test("SYSTEM: Socket.io + HTTP server live smoke check (ping_probe)", async (t) => {
  const { Server } = await import(toURL(path.join(BACKEND, "node_modules", "socket.io", "dist", "index.js")));
  const { io: ioClient } = await import(toURL(path.join(FRONTEND, "node_modules", "socket.io-client", "build", "esm", "index.js")));
  const srv = http.createServer(app);
  const io = new Server(srv, { cors: { origin: "*" } });
  io.on("connection", (socket) => {
    socket.on("ping_probe", (data, cb) => cb?.({ serverTime: Date.now(), clientSentTime: data?.clientTimestamp }));
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const { port } = srv.address();
  const client = ioClient(`http://127.0.0.1:${port}`, { transports: ["websocket"] });
  t.after(() => { client.close(); srv.close(); });

  await new Promise((resolve, reject) => {
    client.once("connect", resolve);
    client.once("connect_error", reject);
  });
  const pong = await new Promise((resolve) => {
    client.emit("ping_probe", { clientTimestamp: 12345 }, resolve);
  });
  assert.equal(pong.clientSentTime, 12345);
  assert.equal(typeof pong.serverTime, "number");
});

// ==================== 4. USABILITY & ACCESSIBILITY AUDIT ====================
test("USABILITY: HTML accessibility basics (lang, viewport, img alt)", () => {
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
