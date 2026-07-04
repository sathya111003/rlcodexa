# Backend — Initialization Bottlenecks Report

| Rank | Issue | File & Line | Type | Severity | Impact | Root Cause |
|------|-------|-------------|------|----------|--------|------------|
| 1 | `sequelize.sync({ alter: true })` | `server.js:71` | DB Sync | 🔴 Critical | **3–10s** | Compares all 22 model schemas vs actual DB and issues ALTER TABLE on every restart |
| 2 | Remote AWS RDS connection (ap-south-2) | `config/db.js:4-24` | Network | 🟠 High | **1–3s** | TCP + MySQL handshake to cross-region AWS instance with 30s acquire timeout |
| 3 | `/admin/students` N+1 query pattern | `routes/admin.js:253-296` | Query | 🔴 Critical | **3–8s** | 301 SQL queries for 50 students (1 + 6 sub-queries per student) — no eager loading |
| 4 | Server listens before DB ready | `server.js:39 vs 45` | Race Condition | 🟡 Medium | Variable | `app.listen()` called before `sequelize.authenticate()` + `sync()` |
| 5 | Redundant model requires | `server.js:49-70` + route files | Code Design | 🟢 Low | <500ms | Models loaded twice — once in server.js, once when routes `require()` them |
| 6 | No connection retry logic | `server.js:45-77` | Reliability | 🟡 Medium | Hang on failure | On DB failure, server continues running; no reconnect mechanism |
| 7 | Seed: 250+ sequential INSERTs | `seed.js` | Seed Speed | 🟡 Medium | Slow seed | All operations sequential, no `Promise.all()`, drops + recreates 22 tables |

## Top Priority Fixes (Backend)

| Fix | File | Expected Improvement |
|-----|------|---------------------|
| Replace `.sync({ alter: true })` with manual migrations | `server.js:71` | **-3 to -10s** |
| Use Sequelize `include:` eager loading in `/admin/students` | `routes/admin.js:253-296` | **-3 to -8s** (301 → ~3 queries) |
| Move `app.listen()` after DB connection succeeds | `server.js:39-71` | Eliminates race condition |
