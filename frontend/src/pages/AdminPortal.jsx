import React, { useMemo, lazy } from 'react';
import { Cpu } from 'lucide-react';
import useAdminPortal from './useAdminPortal';
import AdminWhitelist from './AdminWhitelist';
import AdminCollegeHub from './AdminCollegeHub';
import AdminPendingApprovals from './AdminPendingApprovals';
import AdminColleges from './AdminColleges';
import AdminDepartments from './AdminDepartments';
import AdminBatches from './AdminBatches';
import AdminModules from './AdminModules';
import AdminStaff from './AdminStaff';
import AdminStudents from './AdminStudents';
import AdminAssessments from './AdminAssessments';
import AdminAddQuiz from './AdminAddQuiz';
import AdminAddCoding from './AdminAddCoding';
import AdminResults from './AdminResults';
import AdminLogs from './AdminLogs';

const TAB = {
  whitelist: 'whitelist',
  collegehub: 'collegehub',
  pending_approvals: 'pending_approvals',
  colleges: 'colleges',
  departments: 'departments',
  batches: 'batches',
  modules: 'modules',
  staff: 'staff',
  students: 'students',
  assessments: 'assessments',
  addquiz: 'addquiz',
  addcoding: 'addcoding',
  results: 'results',
  syslogs: 'syslogs',
};

const TABS = [
  { key: TAB.whitelist, label: 'Whitelist Control' },
  { key: TAB.collegehub, label: 'College Hub' },
  { key: TAB.pending_approvals, label: 'Pending Approvals' },
  { key: TAB.colleges, label: 'Colleges Database' },
  { key: TAB.departments, label: 'Departments' },
  { key: TAB.batches, label: 'Batches' },
  { key: TAB.modules, label: 'Learning Modules' },
  { key: TAB.staff, label: 'Staff Accounts' },
  { key: TAB.students, label: 'Student Management' },
  { key: TAB.assessments, label: 'Assessments Header' },
  { key: TAB.addquiz, label: 'Add MCQ Question' },
  { key: TAB.addcoding, label: 'Add Coding Task' },
  { key: TAB.results, label: 'Assessment Results' },
  { key: TAB.syslogs, label: 'Realtime Syslogs' },
];

const AdminPortal = () => {
  const h = useAdminPortal();

  const tabContent = useMemo(() => {
    switch (h.activeTab) {
      case TAB.whitelist:
        return <AdminWhitelist
          colleges={h.colleges} filteredStudents={h.filteredStudents}
          whitelistCollege={h.whitelistCollege} setWhitelistCollege={h.setWhitelistCollege}
          newId={h.newId} setNewId={h.setNewId} newName={h.newName} setNewName={h.setNewName}
          newEmail={h.newEmail} setNewEmail={h.setNewEmail}
          newPassword={h.newPassword} setNewPassword={h.setNewPassword}
          handleCreateWhitelistSlot={h.handleCreateWhitelistSlot}
          filterType={h.filterType} setFilterType={h.setFilterType}
        />;
      case TAB.collegehub:
        return <AdminCollegeHub
          colleges={h.colleges} staff={h.staff} students={h.students}
          selectedHubCollege={h.selectedHubCollege} setSelectedHubCollege={h.setSelectedHubCollege}
          setStaffRole={h.setStaffRole} setStaffCollege={h.setStaffCollege} setActiveTab={h.setActiveTab}
          setWhitelistCollege={h.setWhitelistCollege}
          deleteCollege={h.deleteCollege} fetchStaff={h.fetchStaff}
          deleteStaff={h.deleteStaff} deleteStudent={h.deleteStudent} refreshData={h.refreshData}
        />;
      case TAB.pending_approvals:
        return <AdminPendingApprovals
          students={h.students} approveStudent={h.approveStudent} deleteStudent={h.deleteStudent}
        />;
      case TAB.colleges:
        return <AdminColleges
          colleges={h.colleges}
          newClgId={h.newClgId} setNewClgId={h.setNewClgId}
          newClgName={h.newClgName} setNewClgName={h.setNewClgName}
          newClgLoc={h.newClgLoc} setNewClgLoc={h.setNewClgLoc}
          handleCreateCollege={h.handleCreateCollege}
        />;
      case TAB.departments:
        return <AdminDepartments
          colleges={h.colleges} departments={h.departments}
          newDeptId={h.newDeptId} setNewDeptId={h.setNewDeptId}
          newDeptName={h.newDeptName} setNewDeptName={h.setNewDeptName}
          newDeptCollege={h.newDeptCollege} setNewDeptCollege={h.setNewDeptCollege}
          handleCreateDepartment={h.handleCreateDepartment}
        />;
      case TAB.batches:
        return <AdminBatches batches={h.batches} staff={h.staff} />;
      case TAB.modules:
        return <AdminModules
          departments={h.departments} modules={h.modules}
          newModId={h.newModId} setNewModId={h.setNewModId}
          newModName={h.newModName} setNewModName={h.setNewModName}
          newModTopics={h.newModTopics} setNewModTopics={h.setNewModTopics}
          newModDept={h.newModDept} setNewModDept={h.setNewModDept}
          handleCreateModule={h.handleCreateModule}
        />;
      case TAB.staff:
        return <AdminStaff
          colleges={h.colleges} staff={h.staff}
          staffRole={h.staffRole} setStaffRole={h.setStaffRole}
          staffName={h.staffName} setStaffName={h.setStaffName}
          staffEmail={h.staffEmail} setStaffEmail={h.setStaffEmail}
          staffPass={h.staffPass} setStaffPass={h.setStaffPass}
          staffPhone={h.staffPhone} setStaffPhone={h.setStaffPhone}
          staffDept={h.staffDept} setStaffDept={h.setStaffDept}
          staffSpec={h.staffSpec} setStaffSpec={h.setStaffSpec}
          staffExp={h.staffExp} setStaffExp={h.setStaffExp}
          staffCollege={h.staffCollege} setStaffCollege={h.setStaffCollege}
          handleCreateStaff={h.handleCreateStaff}
        />;
      case TAB.students:
        return <AdminStudents
          colleges={h.colleges} departments={h.departments} students={h.students}
          studentCollege={h.studentCollege} setStudentCollege={h.setStudentCollege}
          studentHod={h.studentHod} setStudentHod={h.setStudentHod}
          studentTrainer={h.studentTrainer} setStudentTrainer={h.setStudentTrainer}
          studentDepartment={h.studentDepartment} setStudentDepartment={h.setStudentDepartment}
          studentId={h.studentId} setStudentId={h.setStudentId}
          studentName={h.studentName} setStudentName={h.setStudentName}
          studentEmail={h.studentEmail} setStudentEmail={h.setStudentEmail}
          studentPassword={h.studentPassword} setStudentPassword={h.setStudentPassword}
          handleCreateStudent={h.handleCreateStudent}
          getHodsForCollege={h.getHodsForCollege} getTrainersForCollege={h.getTrainersForCollege}
        />;
      case TAB.assessments:
        return <AdminAssessments
          assessments={h.assessments}
          assTitle={h.assTitle} setAssTitle={h.setAssTitle}
          assType={h.assType} setAssType={h.setAssType}
          assDuration={h.assDuration} setAssDuration={h.setAssDuration}
          assMarks={h.assMarks} setAssMarks={h.setAssMarks}
          handleCreateAssessment={h.handleCreateAssessment}
        />;
      case TAB.addquiz:
        return <AdminAddQuiz
          assessments={h.assessments}
          selectedAssessmentId={h.selectedAssessmentId} setSelectedAssessmentId={h.setSelectedAssessmentId}
          qModule={h.qModule} setQModule={h.setQModule}
          quizQ={h.quizQ} setQuizQ={h.setQuizQ}
          quizOptA={h.quizOptA} setQuizOptA={h.setQuizOptA}
          quizOptB={h.quizOptB} setQuizOptB={h.setQuizOptB}
          quizOptC={h.quizOptC} setQuizOptC={h.setQuizOptC}
          quizOptD={h.quizOptD} setQuizOptD={h.setQuizOptD}
          quizAns={h.quizAns} setQuizAns={h.setQuizAns}
          handleAddQuizQuestion={h.handleAddQuizQuestion}
        />;
      case TAB.addcoding:
        return <AdminAddCoding
          codeTitle={h.codeTitle} setCodeTitle={h.setCodeTitle}
          codeDesc={h.codeDesc} setCodeDesc={h.setCodeDesc}
          codeDiff={h.codeDiff} setCodeDiff={h.setCodeDiff}
          codeLang={h.codeLang} setCodeLang={h.setCodeLang}
          tcInput={h.tcInput} setTcInput={h.setTcInput}
          tcOutput={h.tcOutput} setTcOutput={h.setTcOutput}
          codeModule={h.codeModule} setCodeModule={h.setCodeModule}
          handleAddCodingQuestion={h.handleAddCodingQuestion}
        />;
      case TAB.results:
        return <AdminResults students={h.students} />;
      case TAB.syslogs:
        return <AdminLogs activityLogs={h.activityLogs} />;
      default:
        return null;
    }
  }, [h]);

  return (
    <div>
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '8px' }}>
            <Cpu size={12} style={{ marginRight: '4px' }} /> COLLEGE CONTROL TERMINAL
          </div>
          <h1 className="page-title">
            Admin <span>{h.activeTab.toUpperCase()} Manager</span>
          </h1>
        </div>
        <button
          className="btn-neon"
          onClick={() => { if (confirm("Flush all database logs and records back to initial states?")) { h.resetAllData(); } }}
          style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.3)', boxShadow: 'none' }}
        >
          Reset Database
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', flexWrap: 'wrap' }}>
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => h.setActiveTab(tab.key)}
            className="btn-cyber-outline"
            style={{ padding: '8px 16px', fontSize: '13px', background: h.activeTab === tab.key ? 'rgba(0, 191, 255, 0.1)' : 'transparent' }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabContent}
    </div>
  );
};

export default AdminPortal;
