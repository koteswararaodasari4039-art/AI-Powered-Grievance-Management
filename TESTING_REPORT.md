# Testing Report — AI Public Grievance Redressal Portal

## How to Run Tests

### Backend + System + Usability Automated Suite
```bash
cd "SIH - MOCK/Backend"
npm test
```

### Frontend Lint & Production Build
```bash
cd "SIH - MOCK/Frontend/client"
npm run lint
npm run build
```

---

## Summary of Testing Performed

| Testing Type | Scope Covered | Tool / Method | Status |
| :--- | :--- | :--- | :--- |
| **Unit Testing** | AI emergency heuristic (`detectEmergencyHeuristic`), AI & chat fallbacks, `User` & `Complaint` Mongoose schemas, `protect` & `authorize` middleware, frontend `utils/auth.js` | `node --test` (`Backend/tests/app.test.mjs`) | **Passed** |
| **Integration Testing** | Express HTTP routes (`/` Health, `/api/network/*`, `/api/auth/register`, `/api/auth/login`, `/api/complaints/track/:id`, `/api/ai/analyze`), RBAC (`401`/`403`), security & rate-limit headers | `node --test` + native `fetch` (DB mocked) | **Passed** |
| **System Testing** | `oxlint` static analysis (`0 errors`), `vite build` production bundle (`dist/`), live Socket.io `ping_probe` WebSocket handshake | `oxlint`, `vite`, `socket.io-client` | **Passed** |
| **Usability & Accessibility Testing** | `index.html` `lang` & `viewport` meta, `<img>` `alt` attributes, form `<label>` & `alert()` audit, static `<Link>` route verification | Automated JSX/HTML audit | **Completed** |

---

## Key Defects Identified During Testing

1. **Security — Privilege Escalation (`Backend/controllers/authController.js`):** `register` accepts `role` directly from `req.body` instead of forcing `"citizen"`.
2. **Security — Public Cache on Private APIs (`Backend/app.js`):** `Cache-Control: public, max-age=300` is applied globally to all `/api/*` routes.
3. **Privacy — Public PII Exposure (`Backend/controllers/complaintController.js`):** `GET /api/complaints/track/:id` returns `assignedOfficer.email` and `assignedOfficer.phone` without authentication.
4. **Reliability — Null User Crash (`Backend/middleware/authmiddleware.js`):** `authorize` crashes if `req.user` is `null` (e.g., deleted user with valid JWT).
5. **Deployment — Linux Case-Sensitivity (`Backend/routes/*.js`):** 7 route files import `../middleware/authMiddleware.js` instead of `../middleware/authmiddleware.js`.
6. **Usability — Broken Routes & Blocking Alerts (`Frontend/client/src`):**
   - Broken links to `/forgot-password`, `/officer/complaints`, and `/ai-assistant`.
   - 38 blocking `alert()` calls, 44 `<label>` elements without `htmlFor`, and default `<title>client</title>` in `index.html`.
