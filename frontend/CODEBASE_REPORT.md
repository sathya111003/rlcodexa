# CodeGate LMS — Complete Codebase Analysis Report

> Generated: 2026-07-03 | Frontend: React 19 + Vite 8

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Frontend Architecture Overview](#frontend-architecture-overview)
3. [Complete Page & Component Inventory](#complete-page--component-inventory)
4. [Service Layer Analysis](#service-layer-analysis)
5. [API Call Mapping (Every Request)](#api-call-mapping-every-request)
6. [Frontend-Backend Gap Analysis](#frontend-backend-gap-analysis)
7. [State Management Analysis](#state-management-analysis)
8. [Offline Mode Architecture](#offline-mode-architecture)
9. [Missing Features & Pages](#missing-features--pages)
10. [Response Format Handling Issues](#response-format-handling-issues)
11. [Architectural Issues](#architectural-issues)
12. [Prioritized Improvement Roadmap](#prioritized-improvement-roadmap)
13. [Summary Statistics](#summary-statistics)

---

## Executive Summary

| Metric | Count |
|--------|-------|
| **Frontend source files** | **86** |
| **Pages** | **18** |
| **Service files** | **4** |
| **Data files (offline content)** | **28** |
| **Components** | **9** |
| **Style files** | **6** |
| **Test files** | **0** |
| **API endpoints frontend calls** | **~20** (backend has 64) |
| **API calls that 404** | **5** |
| **Hardcoded localhost URLs** | **1** (HodPortal.jsx) |

**Bottom line:** The frontend is heavily offline-first — most assessment content comes from local `data/` files rather than the API. Only ~20 of the backend's 64 endpoints are actually used. Five API calls hit wrong URLs and will 404. The service layer is frequently bypassed by pages using raw `fetch()` directly. The single AssessmentContext (919 lines) manages all state.

---

## Frontend Architecture Overview

### Technology Stack

```
Framework:    React 19 + Vite 8 (ESM)
HTTP Client:  Custom fetch() wrapper (services/api.js)
State Mgmt:   Single AssessmentContext (919 lines)
Routing:      State-based switch in App.jsx (NO router library)
Styling:      Inline JS objects + index.css (806 lines)
Icons:        lucide-react
Tests:        NONE
```

### Architecture Convention (from Rules.md)

```
JSX → Custom Hook → Service → Axios Instance → Backend
```

**Reality:** This convention is frequently violated. Many pages bypass the service layer entirely and call `fetch()` directly.

### File Layout

```
src/
├── App.jsx                        (174 lines — page router)
├── index.css                      (806 lines — design system)
├── App.css                        (1 line — cleared)
│
├── context/
│   └── AssessmentContext.jsx       (919 lines — ALL state)
│
├── services/
│   ├── api.js                     (24 lines — fetch wrapper)
│   ├── authService.js             (17 lines — 14 API functions)
│   ├── studentService.js          (1 line — runCode)
│   └── trainerService.js          (5 lines — 5 API functions)
│
├── hooks/
│   ├── useAssessment.js
│   ├── useEvaluation.js
│   └── useQuizNavigation.js
│
├── pages/                         (18 page components)
├── components/                    (9 shared components)
├── data/                          (28 files — offline quiz content)
└── styles/                        (6 style files)
```

---

## Complete Page & Component Inventory

### Pages (18)

| # | Component | Route Key | Role | Backend Connected? |
|---|-----------|-----------|------|-------------------|
| 1 | Login.jsx | `login` | All | ✅ Yes |
| 2 | Register.jsx | `register` | All | ✅ Yes |
| 3 | Dashboard.jsx | `dashboard` | All | ⚠️ Partial |
| 4 | QuizHub.jsx | `quizhub` | Student | ❌ No (local data) |
| 5 | Aptitude.jsx | `aptitude` | Student | ❌ No (local data) |
| 6 | CodingMCQ.jsx | `coding-mcq` | Student | ❌ No (local data) |
| 7 | DatabaseSQL.jsx | `database-sql` | Student | ❌ No (local data) |
| 8 | ComputerFundamentals.jsx | `computer-fundamentals` | Student | ❌ No (local data) |
| 9 | Quiz.jsx | `quiz` | Student | ⚠️ Calls API but uses FALLBACK_QUESTIONS |
| 10 | Coding.jsx → Coding/Coding.jsx | `coding` | Student | ✅ Yes (code execution) |
| 11 | Evaluation.jsx | `evaluation` | Student | ❌ No (local state) |
| 12 | Certificate.jsx | `certificate` | Student | ⚠️ Partial |
| 13 | Leaderboard.jsx | `leaderboard` | Student | ⚠️ Partial |
| 14 | StaffPortal.jsx | `staff-directory`, `staff-keys` | Trainer | ✅ Yes |
| 15 | HodPortal.jsx | `hod-analytics`, `hod-infractions` | HOD | ✅ Yes |
| 16 | AdminPortal.jsx | `admin-whitelist`, `admin-logs` | Admin | ✅ Yes |

### Shared Components (9)

| Component | Purpose |
|-----------|---------|
| Sidebar.jsx | Navigation sidebar (role-based) |
| SecureMonitor.jsx | Tab-switch detection, proctoring overlay |
| ErrorBoundary.jsx | Global React error boundary |
| CyberGrid.jsx | Background grid animation |
| BulkUpload.jsx | Bulk question upload UI |
| ModuleSelection.jsx | Quiz module selector |
| SubModuleSelection.jsx | Quiz sub-module selector |
| GroupSelection.jsx | Quiz group selector |
| QuestionView.jsx | Quiz question display |
| QuizOptionCard.jsx | Quiz answer option card |
| SubmittedResult.jsx | Quiz completion results |

### Data Files (28 — offline content)

| Category | Files | Description |
|----------|-------|-------------|
| Aptitude | `data/aptitude/index.js` + 11 modules | Full aptitude question bank |
| Coding MCQ | `data/codingMCQ/index.js` + 10 topics | Coding multiple-choice questions |
| Database SQL | `data/databaseSQL/index.js` + 7 modules | SQL practice questions |
| Computer Fundamentals | `data/computerFundamentals/index.js` + 7 modules | CS fundamentals questions |
| Coding | `data/codingModules.js`, `data/pythonLoops.js`, `data/pythonDataStructures.js`, `data/javaModules.js` | Coding challenge definitions |
| Whitelist | `data/whitelistData.js` | 50 pre-seeded student records |

---

## Service Layer Analysis

### `services/api.js` (24 lines)

```javascript
// Base URL logic:
if (window.location.hostname === 'localhost')
  → 'http://localhost:5000/api'
else
  → 'https://rlcodexabackendlast.onrender.com/api'

// Exports: get(), post(), put(), remove()
// Each returns: the raw JSON parsed response (pass-through, no normalization)
```

**Issue:** Returns raw backend response as-is. Since backend has two inconsistent formats (raw array vs `{ success }`), consumer code must handle both.

### `services/authService.js` (17 lines — 14 functions)

| Function | Method | URL | Status |
|----------|--------|-----|--------|
| `fetchBackendStatus()` | GET | `/health` | ✅ |
| `fetchStudents()` | GET | `/admin/students` | ✅ |
| `fetchSyslogs()` | GET | `/admin/syslogs` | ✅ |
| `fetchColleges()` | GET | `/admin/colleges` | ✅ |
| `fetchDepartments()` | GET | `/admin/departments` | ✅ |
| `fetchBatches()` | GET | `/admin/batches` | ✅ |
| `fetchSections()` | GET | `/admin/sections` | ✅ |
| `fetchSemesters()` | GET | `/admin/semesters` | ✅ |
| `fetchModules()` | GET | `/admin/modules` | ✅ |
| `register(payload)` | POST | `/auth/register` | ✅ |
| `registerDirect(payload)` | POST | `/auth/register-direct` | ✅ |
| `login(payload)` | POST | `/auth/login` | ✅ |
| `logout(payload)` | POST | `/auth/logout` | ❌ **404 — no backend route** |
| `saveCompletedModule(payload)` | POST | `/student/completed-modules` | ✅ |

### `services/studentService.js` (1 function)

| Function | Method | URL | Status |
|----------|--------|-----|--------|
| `runCode(code, language, input)` | POST | `/student/run-code` | ✅ |

### `services/trainerService.js` (5 functions)

| Function | Method | URL | Status |
|----------|--------|-----|--------|
| `getAssessments()` | GET | `/trainer/assessments` | ✅ |
| `getSubmissions()` | GET | `/trainer/submissions` | ✅ |
| `addQuizQuestion(data)` | POST | `/trainer/questions/quiz` | ✅ |
| `addCodingQuestion(data)` | POST | `/trainer/questions/coding` | ✅ |
| `toggleModuleAccess(studentId, moduleId, action)` | POST | `/trainer/students/:studentId/:action` | ❌ **404 — no backend route** |

---

## API Call Mapping (Every Request)

### Calls from AssessmentContext.jsx (via authService)

| Call | Trigger | Online Path | Offline Fallback |
|------|---------|-------------|------------------|
| `fetchBackendStatus()` | Every 15s (interval) | Checks server online status | — |
| `fetchStudents()` | On login + online switch | `GET /admin/students` | Uses `INITIAL_STUDENT_WHITELIST` (50 records) |
| `fetchColleges()` | On context init | `GET /admin/colleges` | Empty array |
| `fetchDepartments()` | On context init | `GET /admin/departments` | Hardcoded `DEPARTMENTS` array |
| `fetchBatches()` | On context init | `GET /admin/batches` | Empty array |
| `fetchModules()` | On context init | `GET /admin/modules` | Empty array |
| `register(payload)` | Registration form | `POST /auth/register` | Local state update |
| `login(payload)` | Login form | `POST /auth/login` | Local state search |
| `logout(payload)` | Logout button | `POST /auth/logout` | ❌ **404** |
| `saveCompletedModule(payload)` | Module completion | `POST /student/completed-modules` | localStorage |

### Calls from AdminPortal.jsx (raw fetch — NOT using service layer)

| Method | URL | Status |
|--------|-----|--------|
| GET | `/api/admin/colleges` | ✅ (should use service) |
| POST | `/api/admin/colleges` | ✅ |
| POST | `/api/admin/staff` | ✅ |
| POST | `/api/trainer/assessments` | ✅ |
| POST | `/api/trainer/questions/quiz` | ✅ |
| POST | `/api/trainer/questions/coding` | ✅ |
| POST | `/api/admin/students/whitelist` | ✅ |
| **POST** | **`/api/admin/approve-student/:id`** | ❌ **Wrong path — backend has `POST /admin/students/approve`** |
| **DELETE** | **`/api/admin/delete-student/:id`** | ❌ **Wrong path — backend has `DELETE /admin/students/:studentId`** |
| **POST** | **`/api/admin/flush-database`** | ❌ **Wrong path — backend has `POST /admin/reset`** |

### Calls from HodPortal.jsx (raw fetch — NOT using service layer)

| Method | URL | Status |
|--------|-----|--------|
| GET | **`http://localhost:5000/api/hod/reports?department=X`** | ⚠️ **Hardcoded localhost — breaks in production** |
| GET | **`http://localhost:5000/api/hod/infractions?department=X`** | ⚠️ **Hardcoded localhost — breaks in production** |

### Calls from StaffPortal.jsx (raw fetch — NOT using service layer)

| Method | URL | Status |
|--------|-----|--------|
| GET | `/api/trainer/assessments` | ✅ |
| GET | `/api/trainer/submissions` | ✅ |
| POST | `/api/trainer/questions/quiz` | ✅ |
| POST | `/api/trainer/questions/coding` | ✅ |
| GET | `/api/student/questions/coding` | ✅ |
| GET | `/api/student/questions/quiz/:id` | ✅ |
| **POST** | **`/api/trainer/students/:id/lock`** | ❌ **Missing backend endpoint** |
| **POST** | **`/api/trainer/students/:id/unlock`** | ❌ **Missing backend endpoint** |

### Calls from Quiz.jsx (raw fetch)

| Method | URL | Status |
|--------|-----|--------|
| GET | `/api/student/questions/quiz/ASM001` | ✅ (but falls back to `FALLBACK_QUESTIONS`) |

---

## Frontend-Backend Gap Analysis

### 5 API Calls That Will 404

| # | Page | URL Called | Backend Expects |
|---|------|------------|-----------------|
| 1 | Context | `POST /api/auth/logout` | **No logout endpoint exists** |
| 2 | AdminPortal | `POST /api/admin/approve-student/:studentId` | `POST /api/admin/students/approve` (body: `{ studentId }`) |
| 3 | AdminPortal | `DELETE /api/admin/delete-student/:studentId` | `DELETE /api/admin/students/:studentId` |
| 4 | StaffPortal | `POST /api/trainer/students/:id/lock` | **No lock endpoint exists** |
| 5 | StaffPortal | `POST /api/trainer/students/:id/unlock` | **No unlock endpoint exists** |

### 3 More Calls With Wrong Paths

| # | Page | URL Called | Backend Has |
|---|------|------------|-------------|
| 6 | AdminPortal | `POST /api/admin/flush-database` | `POST /api/admin/reset` |
| 7 | AdminPortal | `POST /api/admin/students/bulk-approve` | **Nothing** |
| 8 | AdminPortal | `GET /api/admin/questions` | **Nothing** |
| 9 | AdminPortal | `DELETE /api/admin/questions/:id` | **Nothing** |

### Hardcoded Production-Breaking URLs

| File | Code | Problem |
|------|------|---------|
| `HodPortal.jsx:24` | `fetch(\`http://localhost:5000/api/hod/reports?department=...\`)` | Will fail on Render.com/deployed env |
| `HodPortal.jsx:29` | `fetch(\`http://localhost:5000/api/hod/infractions?department=...\`)` | Will fail on Render.com/deployed env |

### Backend Endpoints With No Frontend UI (~40)

These are fully implemented on the backend but the frontend never calls them:

**Admin:**
- `GET/POST/DELETE /admin/batches` → No batch management UI
- `GET/POST/DELETE /admin/sections` → No section management UI
- `GET/POST/DELETE /admin/semesters` → No semester management UI
- `GET/POST/DELETE /admin/modules` → No dedicated module management UI
- `GET /admin/syslogs` → No logs viewer
- `GET /admin/analytics` → No analytics dashboard
- `POST /admin/students/assign` → No student assignment UI

**HOD:**
- `GET /hod/students` → Not displayed (only reports/infractions are)
- `GET /hod/trainers` → Not displayed
- `GET /hod/assessment-reports` → Not displayed
- `GET /hod/progress` → Not displayed

**Trainer:**
- `GET/POST/DELETE /trainer/schedules` → No schedule calendar UI
- `GET /trainer/modules/assignments` → No module assignments viewer
- `POST /trainer/evaluate` → No evaluation/scoring UI
- `GET /trainer/results` → No results viewer
- `POST /trainer/questions/bulk` → Bulk upload component exists but not online-connected

**Student:**
- `GET /student/modules` → Not called (uses local data)
- `GET /student/assessments` → Not called
- `POST /student/session/start` → Not called
- `POST /student/session/end` → Not called
- `POST /student/attempts` → Not called
- `POST /student/submissions/quiz` → Quiz.jsx uses local fallback
- `POST /student/submissions/coding` → Coding.jsx handles locally
- `GET /student/results/:id` → Not displayed
- `GET /student/certificates/:id` → No certificate gallery

---

## State Management Analysis

### AssessmentContext.jsx (919 lines — single file)

**State variables:**

| Variable | Type | Default | Persisted? |
|----------|------|---------|------------|
| `currentUser` | Object | null | Yes — localStorage `currentUser` |
| `students` | Array | Empty (50 from whitelist) | No |
| `colleges` | Array | `[]` | No |
| `departments` | Array | `[]` | No |
| `batches` | Array | `[]` | No |
| `sections` | Array | `[]` | No |
| `semesters` | Array | `[]` | No |
| `modules` | Array | `[]` | No |
| `completedModules` | Object | `{}` | Yes — localStorage |
| `activityLogs` | Array | `[]` | No |
| `isOnline` | Boolean | `false` | No |
| `globalLoading` | Boolean | `true` | No |
| `securityOverlay` | Object | `null` | No |

**Context methods (20+):**

| Method | Parameters | Online Behavior | Offline Behavior |
|--------|-----------|----------------|------------------|
| `loginStudent(email, password, role)` | email, password, role | `POST /auth/login` + localStorage | Search local `students` array |
| `registerStudent(...)` | id, name, email, dept, pwd | `POST /auth/register` | Local state update |
| `registerDirectStudent(...)` | id, name, email, college, dept, pwd | `POST /auth/register-direct` | Local state + localStorage |
| `logoutStudent()` | — | `POST /auth/logout` → ❌ **404** | Clears localStorage |
| `updateQuizScore(score)` | score | Sets `currentUser` fields | Same |
| `updateCodingScore(score)` | score | Sets `currentUser` fields | Same |
| `saveAssessmentResult(type, id, score)` | type, id, score | `POST /student/completed-modules` | localStorage |
| `isModuleCompleted(type, id)` | type, id | Checks `completedModules` | Same |
| `resetAllData()` | — | Clears everything | Same |
| `addActivityLog(user, role, action, details)` | — | Logs context state | Same |
| `addInfraction(type, message)` | — | Sets security overlay | Same |
| `clearSecurityOverlay()` | — | Clears overlay | Same |
| `addModule(module)` | module | Context + backend | Context only |
| `addSubModule(key, sub)` | key, sub | Context | Context |
| `fetchBackendData()` | — | Fetches students, modules, etc. | — |

**Issue:** Everything in one file — violates single responsibility principle. Should be split into UserContext, ModuleContext, AssessmentContext, etc.

---

## Offline Mode Architecture

### localStorage Keys

| Key | Content | Set By |
|-----|---------|--------|
| `currentUser` | Logged-in user object | `loginStudent()`, `registerStudent()` |
| `codegate_v2_completed_modules` | `{ "type_id": { score, date } }` | `saveAssessmentResult()` |
| `codegate_v2_bulk_questions` | Array of bulk-uploaded questions | BulkUpload component |
| `codegate_v2_activity_logs` | Array of activity logs | `addActivityLog()` |
| `codegate_v2_students` | Students array | `fetchBackendData()` |

### Online/Offline Dual Path Pattern

Every data operation follows this structure:

```javascript
const someMethod = async (params) => {
  if (isOnline) {
    // Call backend API
    try {
      const result = await apiCall(params);
      updateLocalState(result);
    } catch (e) {
      // Silently fall back to offline
      handleOffline(params);
    }
  } else {
    handleOffline(params);
  }
};
```

### Offline-Only Features (no API dependency)

| Feature | Data Source | Persistence |
|---------|------------|-------------|
| Aptitude quizzes | `data/aptitude/` (11 modules) | None (in-memory) |
| Coding MCQ | `data/codingMCQ/` (10 topics) | None |
| Database SQL | `data/databaseSQL/` (7 modules) | None |
| Computer Fundamentals | `data/computerFundamentals/` (7 modules) | None |
| Daily Quiz | FALLBACK_QUESTIONS constant in Quiz.jsx | None |
| Coding challenges | `data/codingModules.js` | None |
| Student whitelist | `data/whitelistData.js` (50 records) | localStorage |

---

## Missing Features & Pages

### Features With Backend But No Frontend

| Feature | Backend Status | Frontend Status | Priority |
|---------|---------------|-----------------|----------|
| Schedule Management (Create/Edit/Delete) | ✅ Full CRUD | ❌ No UI | **High** |
| Assessment Creation Wizard | ✅ Create endpoint | ⚠️ Basic form only | **High** |
| Question Management (List/Edit/Delete) | ❌ Missing endpoints | ❌ No UI | **High** |
| Module Lock/Unlock per Student | ❌ Missing endpoints | ⚠️ Has UI but no backend | **High** |
| Batch Management | ✅ Full CRUD | ❌ Not exposed | Medium |
| Section Management | ✅ Full CRUD | ❌ Not exposed | Medium |
| Semester Management | ✅ Full CRUD | ❌ Not exposed | Medium |
| Trainer Evaluation Dashboard | ✅ Full endpoint | ❌ No evaluation UI | Medium |
| Student Session Monitoring | ✅ Full endpoint | ❌ No real-time monitor | Medium |
| System Logs Viewer | ✅ Full endpoint | ❌ Logs fetched but not displayed | Medium |
| Analytics Dashboard | ✅ Full endpoint | ❌ No analytics page | Medium |
| Certificate Gallery | ✅ Full endpoint | ❌ No certificate list | Low |
| Student Profile Editing | ❌ Not implemented | ❌ No profile page | Low |
| Bulk Question Upload (online) | ✅ Bulk endpoint | ⚠️ Component exists but offline-only | Low |

### Features Frontend Has With No Backend

| Feature | Frontend Status | Backend Status | Status |
|---------|----------------|---------------|--------|
| Module Lock/Unlock buttons | ✅ Has UI in StaffPortal | ❌ Missing endpoints | **Fix needed** |
| Bulk Approve Students | ✅ Has UI in AdminPortal | ❌ Missing endpoint | **Fix needed** |
| Question Delete buttons | ✅ Has UI in AdminPortal | ❌ Missing endpoint | **Fix needed** |
| Question List view | ✅ Has UI in AdminPortal | ❌ Missing endpoint | **Fix needed** |

---

## Response Format Handling Issues

### The Problem

Backend returns **two inconsistent formats**. The frontend service layer (`api.js`) passes through whatever the backend sends without normalization. Pages then handle the response differently.

### Inconsistent Handling Across Pages

| Page | How It Parses Response | Issue |
|------|------------------------|-------|
| Context `fetchStudents()` | `const studentsData = await fetchStudents(); setStudents(studentsData);` | Assumes backend returns an array (it does) |
| `fetchColleges()` in AdminPortal | `const data = await res.json(); setColleges(data);` | Assumes backend returns an array (it does) — but doesn't check `success` |
| `fetchAssessments()` in AdminPortal | `const data = await res.json(); setAssessments(data);` | Same — array assumption |
| `fetchStaff()` in AdminPortal | `const data = await res.json(); setStaff(data);` | Same |
| `fetchAssessments()` in StaffPortal | `const data = await res.json(); setAssessments(data.filter(...))` | Same |
| `fetchSubmissions()` in StaffPortal | `const data = await res.json(); setSubmissions(data);` | Same |
| HodPortal reports | `const repData = await repRes.json(); setReportData(repData);` | Expects `{ registeredCount, ... }` directly |
| HodPortal infractions | `const infData = await infRes.json(); setInfractions(infData);` | Expects array directly |

### Speculative Fix

The backend needs to standardize to `{ success, message?, ...data }` on all responses. Then the frontend `api.js` should normalize this into a consistent shape. Or create a response interceptor that unwraps `{ success, data }` → `data`.

---

## Architectural Issues

### 🔴 Critical

| # | Issue | Location | Detail |
|---|-------|----------|--------|
| 1 | **Service layer bypassed** | AdminPortal, HodPortal, StaffPortal, Quiz | 4 pages use `fetch()` directly instead of service imports |
| 2 | **Hardcoded localhost URL** | `HodPortal.jsx:24,29` | `http://localhost:5000` will 404 in production |
| 3 | **Single massive context** | `AssessmentContext.jsx` (919 lines) | Violates single responsibility, hard to maintain/test |
| 4 | **No test files** | — | Zero tests across all 86 files |

### 🟠 High

| # | Issue | Location | Detail |
|---|-------|----------|--------|
| 5 | **Duplicate coding page** | `pages/Coding.jsx` + `pages/Coding/Coding.jsx` | Wrapper just re-exports — unnecessary indirection |
| 6 | **Inline styles everywhere** | All components | Mixed with JSX — violates separation of concerns |
| 7 | **No error boundaries per page** | Only global ErrorBoundary | One page crash takes down entire app |
| 8 | **Direct DOM manipulation** | Multiple components | Interacting with DOM outside React's control |

### 🟡 Medium

| # | Issue | Detail |
|---|-------|--------|
| 9 | No TypeScript | 86 files with zero type safety |
| 10 | No router library | `switch` statement in App.jsx for routing |
| 11 | Confusing import order | Some files follow convention, others don't |
| 12 | AI-avatar service from external URL | DiceBear API calls on every render |
| 13 | No loading skeletons | All pages show "INITIALIZING SYSTEM" text |

---

## Prioritized Improvement Roadmap

### 🚨 Phase 1 — Critical (Week 1)

| # | Task | Effort | Impact |
|---|------|--------|--------|
| 1 | **Route all pages through service layer** — remove raw `fetch()` from AdminPortal, HodPortal, StaffPortal, Quiz | 2 days | 🔴 Reliability |
| 2 | **Fix hardcoded localhost** in HodPortal — use `API_BASE_URL` from context | 0.5 day | 🔴 Production bug |
| 3 | **Fix 5 mismatched API calls** — align with backend paths | 1 day | 🔴 404 fixes |
| 4 | **Remove duplicate Coding page** — consolidate `pages/Coding/Coding.jsx` | 0.5 day | 🟠 Cleanup |

### ⚠️ Phase 2 — High Priority (Week 2)

| # | Task | Effort |
|---|------|--------|
| 5 | Split AssessmentContext into smaller contexts (UserContext, ModuleContext, AssessmentContext) | 2 days |
| 6 | Add consistent error handling — wrap all API calls with try/catch + user feedback | 1 day |
| 7 | Add loading skeletons to all pages (replace "INITIALIZING SYSTEM" text) | 1 day |
| 8 | Add per-page ErrorBoundary components | 0.5 day |

### 📋 Phase 3 — Medium Priority (Week 3)

| # | Task | Effort |
|---|------|--------|
| 9 | Add Schedule Management UI (calendar view for trainer) | 2 days |
| 10 | Add Question Management UI (list/edit/delete for admin) | 2 days |
| 11 | Add Analytics Dashboard page | 2 days |
| 12 | Connect BulkUpload component to backend `POST /trainer/questions/bulk` | 0.5 day |

### 🎯 Phase 4 — Low Priority (Week 4+)

| # | Task | Effort |
|---|------|--------|
| 13 | Add Profile Editing page | 1 day |
| 14 | Add Certificate Gallery page | 1 day |
| 15 | Extract inline styles to Style.js files (follow Rules.md convention) | 3 days |
| 16 | Add integration tests for all API-connected pages | 3 days |
| 17 | Add unit tests for context methods and hooks | 2 days |

---

## Summary Statistics

### Frontend Codebase

| Category | Count |
|----------|-------|
| Total source files | **86** |
| Pages | 18 |
| Shared components | 9 |
| Service files | 4 |
| Context files | 1 (919 lines) |
| Hook files | 3 |
| Data files | 28 |
| Style files | 6 |
| Test files | **0** |

### API Usage

| Category | Count |
|----------|-------|
| Backend endpoints total | 64 |
| Frontend calls that work | ~20 |
| Calls that 404 | **5** |
| Backend endpoints never called | ~40 |
| Service layer functions | 20 |
| Pages using raw fetch() | **4** |

### Gaps & Issues

| Category | Count |
|----------|-------|
| Hardcoded production-breaking URLs | 1 file (HodPortal) |
| Duplicate page files | 1 (Coding.jsx) |
| API path mismatches | 5 |
| Missing endpoint calls | 4 (bulk-approve, questions, lock/unlock) |
| Unconnected backend features | ~15 |
| Test files | **0** |

---

*Report generated from codebase analysis — frontend at `D:\New folder\rlcodexa_assesment\frontend`*
