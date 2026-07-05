# CRITICAL SECURITY ISSUES — FRONTEND

## 1. CRITICAL: No Authentication Token Storage/Sending

**The frontend never sends any authentication proof to the backend after login.**

On login, the backend returns a JSON user object (no JWT, no session cookie). The frontend stores it in `localStorage` under `'currentUser'` (`DataContext.jsx:373`). On all subsequent API calls, **no token, header, or credential is included** in requests. The backend has no way to identify or verify the caller.

**Impact:** This combines with the backend having no auth middleware — the entire system is trivially bypassable.

---

## 2. Role-Specific Gaps

### Student Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **No session token received or stored** | CRITICAL | `DataContext.jsx:358-393` — only stores `sessionUser` object |
| **No offline login capability** | LOW | `DataContext.jsx:391` — returns error when backend unreachable |
| **Forgot password is fake** | MEDIUM | `Login.jsx:128` — `alert()` only, no actual flow |

### Admin Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **Admin panel accessible via URL guess** | HIGH | `App.jsx:renderContent()` — NO role check on page switching |
| **No admin-specific frontend security** | MEDIUM | Same `localStorage` token storage (no token at all) |

### HOD Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **HOD dashboard accessible via URL guess** | HIGH | `App.jsx:renderContent()` — NO role check on page switching |
| **No HOD-specific frontend security** | MEDIUM | Same `localStorage` storage |

### Staff/Trainer Login Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **Staff portal accessible via URL guess** | HIGH | `App.jsx:renderContent()` — NO role check on page switching |
| **No staff-specific frontend security** | MEDIUM | Same `localStorage` storage |

---

## 3. Soft ACL — Frontend-Only Role Gating

The entire role-based access control is **purely cosmetic UI filtering** — there is NO enforcement.

| Mechanism | File:Line | Weakness |
|-----------|-----------|----------|
| **Sidebar hides nav items per role** | `Sidebar.jsx:36-80` | User can set any `currentPage` string directly |
| **App.jsx renderContent() has no role check** | `App.jsx:50-110` | Any logged-in user can access any page component |
| **Only 3 methods have DataContext role guards** | `DataContext.jsx:411, 466, 599` | 17+ other methods have no role checks |

**Any user who knows the page name can access:**
| Page Name | Intended Role |
|-----------|---------------|
| `dashboard` | All (dispatches per role) |
| `quizhub` | Student |
| `coding` | Student |
| `evaluation` | Student |
| `leaderboard` | Student |
| `certificate` | Student |
| `staff` | Trainer/Staff |
| `hod-dashboard` | HOD |
| `admin-add` | Admin |
| `admin-logs` | Admin |

---

## 4. Infrastructure Gaps

| Gap | Severity | File:Line |
|-----|----------|-----------|
| **currentUser stored in plaintext localStorage** | HIGH | `DataContext.jsx:373` — `localStorage.setItem('currentUser', ...)` |
| **Logout sends request to non-existent endpoint** | HIGH | `DataContext.jsx:399` — `POST /api/auth/logout` returns 404 |
| **No HTTPS enforcement** | MEDIUM | `axiosClient.js` — uses `http://localhost:5000` |
| **15s health check interval is excessive** | LOW | `DataContext.jsx` — polls every 15s |

---

## 5. Root Cause

```
Login form → role selected in UI → POST /api/auth/login → 
receives JSON user (no token) → stored in localStorage → 
subsequent API calls (no auth header) → 
backend has no middleware anyway
```

The frontend has **no mechanism to prove user identity** to the backend. The `currentUser` object in `localStorage` is self-reported and never verified.

---

## 6. Priority Recommended Fixes

| Priority | Fix | Files |
|----------|-----|-------|
| **P0** | Store JWT token from backend response in memory/localStorage | `DataContext.jsx`, `axiosClient.js` |
| **P0** | Attach JWT via Axios interceptor to ALL API requests | `axiosClient.js` |
| **P0** | Add role-based route guards in `App.jsx:renderContent()` | `App.jsx` |
| **P1** | Clear token on logout properly (don't call 404 endpoint) | `DataContext.jsx:395-408` |
| **P1** | Implement real forgot-password flow | `Login.jsx`, new `useForgotPassword.js` |
| **P2** | Use HttpOnly cookies instead of localStorage for tokens | `axiosClient.js`, login flow |
| **P2** | Add page-level role guards to all sensitive components | `StaffPortal.jsx`, `HodDashboard.jsx`, `AdminAddManage.jsx` |
| **P3** | Enforce HTTPS in production | `axiosClient.js` |
