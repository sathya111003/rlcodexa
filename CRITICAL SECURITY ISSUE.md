# CRITICAL SECURITY ISSUES — BACKEND

## 1. CRITICAL: Zero Authentication/Authorization on All Routes

**No middleware, no token, no session, no role verification exists on any backend route.**

Every route in `auth.js`, `admin.js`, `hod.js`, `trainer.js`, `student.js` — **0 out of 40+ endpoints** — verifies who the caller is. The login endpoint merely validates credentials and returns user data, but produces **no token, no cookie, no session identifier**. All subsequent API calls are completely anonymous; the role-based path prefixes (`/api/admin`, `/api/hod`, `/api/trainer`, `/api/student`) are purely cosmetic URL separations.

**Impact:** Any client who can reach the server can:
- Call `POST /api/admin/reset` to wipe and reseed the database
- Call `POST /api/trainer/evaluate` to change any student's grades
- Call `GET /api/admin/students` to get **all student passwords in plain text**
- Call `POST /api/student/run-code` to execute arbitrary code on the server

---

## 2. Role-Specific Gaps

### Student Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **No password hashing** | CRITICAL | `routes/auth.js:79` — `user.password !== password` |
| **No rate limiting / brute-force protection** | HIGH | `routes/auth.js` — no throttling, CAPTCHA, or lockout |
| **No session token issued** | HIGH | `routes/auth.js:146` — returns JSON, no JWT/cookie |
| **No MFA / 2FA** | MEDIUM | Email+password only |
| **Forgot password is fake** | MEDIUM | No actual reset flow |
| **Password strength not enforced** | MEDIUM | Registration accepts any password |
| **No email verification** | LOW | Direct registration skips email confirmation |

### Admin Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **Admin routes have zero authentication** | CRITICAL | `routes/admin.js` — 916 lines, no middleware |
| **Admin password exposed in seed** | HIGH | `seed.js` — `admin123` hardcoded |
| **No admin-specific session hardening** | HIGH | Same plain-text auth as students |
| **No audit trail for admin actions** | MEDIUM | No verification that logger matches API caller |

### HOD Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **HOD routes have zero authentication** | CRITICAL | `routes/hod.js` — 203 lines, no middleware |
| **No department-scoped access control** | HIGH | Department filter is query param — trivially forged |
| **No HOD-specific session hardening** | HIGH | Same plain-text auth |

### Staff/Trainer Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **Trainer routes have zero authentication** | CRITICAL | `routes/trainer.js` — 362 lines, no middleware |
| **No ownership verification on evaluations** | CRITICAL | `routes/trainer.js` — any caller can grade any student |
| **Assessment/schedule CRUD is unprotected** | HIGH | Any caller can create/update/delete assessments |

---

## 3. Cross-Cutting Infrastructure Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **Plain-text passwords exposed in API response** | CRITICAL | `routes/admin.js:632` — returns `password` field |
| **Arbitrary code execution** | CRITICAL | `routes/student.js:378-656` — `vm.runInContext` + `child_process.exec()` |
| **No logout endpoint exists** | HIGH | `routes/auth.js` — NO route for `/api/auth/logout` |
| **Hardcoded CORS** | MEDIUM | `server.js` — `app.use(cors())` allows all origins |
| **No security headers** | MEDIUM | No helmet/CSP/X-Frame-Options/HSTS |
| **Orphaned route file** | LOW | `routes/entryAssessment.js` — 593 lines, never mounted |
| **Database password exposed** | LOW | `config/db.js` — root with no password |

---

## 4. Root Cause

The architecture relies on a **fundamentally broken trust model**:

```
Frontend role selector → Backend login (no token issued) → 
Frontend localStorage (role stored locally) → 
Subsequent API calls (no auth sent) → 
Backend routes (no verification)
```

The backend places **zero trust** in the client but also **never establishes the client's identity** after login.

---

## 5. Priority Recommended Fixes

| Priority | Fix | Files |
|----------|-----|-------|
| **P0** | JWT-based auth: issue token on login, validate via middleware | `routes/auth.js`, new `middleware/auth.js`, all routers |
| **P0** | Hash passwords with bcrypt | `routes/auth.js`, `seed.js` |
| **P0** | Auth middleware on ALL backend routes | `admin.js`, `hod.js`, `trainer.js`, `student.js` |
| **P1** | Remove password from API responses | `routes/admin.js:632` |
| **P1** | Add logout endpoint | `routes/auth.js` |
| **P1** | Rate limiting on login | `server.js` or `auth.js` |
| **P2** | Sanitize or remove code execution endpoint | `routes/student.js:378-656` |
| **P2** | Security headers (helmet), restrict CORS | `server.js` |
| **P3** | Mount orphaned `entryAssessment.js` | `server.js` |
