▣  Plan · Big Pickle · 43.1s
split into  pahse by pahse and alos need to ipelelt one by one
+ Thought: 1.3s
OK, here's the 4-phase plan. I'll implement one phase at a time, waiting for your go on each.
Phase 1: Backend — POST /trainer/students/create
File: backend/routes/trainer.js
Add new route after GET /students (line 223). Same logic as admin's POST /students/create (admin.js:660-707) but:
ActivityLog role = 'trainer'
Accepts same fields: studentId, name, email, password, college, collegeId, department, departmentId, batchId, sectionId, registerNo
~45 lines added, 1 file changed.
Phase 2: Frontend Service — createStudent()
File: frontend/src/shared/services/staffService.js
Add one line:
export const createStudent = (data) => post('/trainer/students/create', data);
1 line added, 1 file changed.
Phase 3: Frontend Hook — useStaffPortal.js
File: frontend/src/pages/useStaffPortal.js
Add:
showAddStudent state (boolean)
studentForm state (id, name, email, password, department)
handleCreateStudent() async function with online (staffService.createStudent + fetchBackendData) and offline (local array push) paths
Return new state + handler
~50 lines added, 1 file changed.
Phase 4: Frontend UI — StaffDirectory.jsx
File: frontend/src/pages/StaffDirectory.jsx
Add:
Plus, X to lucide-react import
"Add Student" button above filter bar
Inline modal with form (Student ID, Name, Email, Password, Department fields)
Overlay + modal styles
Wire to onAddStudent, showAddStudent, setShowAddStudent props
Update StaffPortal.jsx to pass these props
~100 lines added, 2 files changed.
Total: ~200 lines across 5 files. Ready to start Phase 1?