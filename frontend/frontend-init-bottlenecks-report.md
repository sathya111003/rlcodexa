# Frontend — Initialization Bottlenecks Report

| Rank | Issue | File & Line | Type | Severity | Impact | Root Cause |
|------|-------|-------------|------|----------|--------|------------|
| 1 | 8 sequential API calls (not parallel) | `DataContext.jsx:82-142` | Data Fetching | 🔴 Critical | **2–6s** | Each `await` blocks the next; `Promise.all()` would reduce to ~800ms |
| 2 | `/admin/students` N+1 (301 queries via backend) | `DataContext.jsx → admin.js:253-296` | API Chain | 🔴 Critical | **3–8s** | Frontend calls 1 endpoint; backend does 301 DB queries |
| 3 | 15-second full-data polling | `DataContext.jsx:216-224` | Network | 🟠 High | Continuous | Refetches ALL 8 endpoints every 15s = 36 API calls/min |
| 4 | React StrictMode double-effects | `main.jsx:6-9` | Dev Mode | 🟡 Medium | 2x delay | Effects fire twice in dev, doubling mount time |
| 5 | Eager page imports (no `lazy()`) | `App.jsx:7-22` | Bundle | 🟡 Medium | **1–2s** | All 15 page components bundled eagerly despite AGENTS.md recommending lazy |
| 6 | Dead `AssessmentContext.jsx` (919 lines) | `context/AssessmentContext.jsx` | Bundle Bloat | 🟢 Low | ~200ms | Never imported by any provider, still bundled and parsed |
| 7 | `canvas-confetti` imported unconditionally | `DataContext.jsx:2` | Bundle Bloat | 🟢 Low | <100ms | Heavy library imported at top-level, used only in 2 conditional paths |
| 8 | `localStorage.getItem('currentUser')` on mount | `DataContext.jsx:73-80` | I/O | 🟢 Low | <5ms | Sync read but negligible cost |

## Top Priority Fixes (Frontend)

| Fix | File | Expected Improvement |
|-----|------|---------------------|
| `Promise.all()` for the 8 fetches in `fetchBackendData()` | `DataContext.jsx:82-142` | **-2 to -6s** |
| Move polling from 15s full-refetch to conditional/incremental | `DataContext.jsx:216-224` | Reduces continuous load |
| Add `lazy()` + `Suspense` for page components | `App.jsx:7-22` | **-1 to -2s** initial bundle |
| Remove dead `AssessmentContext.jsx` from bundle | `context/AssessmentContext.jsx` | ~200ms parse time saved |
