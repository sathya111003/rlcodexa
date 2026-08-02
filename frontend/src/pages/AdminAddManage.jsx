import React, { Suspense, lazy } from 'react';
import {
  Building2, Plus, ChevronDown, ChevronRight, Edit3, Trash2, X,
  Users, GraduationCap, ClipboardList, Cpu, Loader2, Eye, EyeOff, Upload,
  Database, BookOpenCheck,
} from 'lucide-react';
import useAdminAddManage from './useAdminAddManage';
import S from './AdminAddManageStyle';

const AdminBulkUpload = lazy(() => import('../components/BulkUpload'));
const AdminQuestionBank = lazy(() => import('../components/questionBank/AdminQuestionBank'));
const AdminAssignModules = lazy(() => import('../components/assignModules/AdminAssignModules'));

const keyframesStyle = `
  @keyframes addSpin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  @keyframes addShimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
  @keyframes addPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
`;

const SECTION_ICONS = {
  colleges: Building2, departments: Building2, staff: Users,
  students: GraduationCap, assessments: ClipboardList,
  questions: Database, assign: BookOpenCheck,
};

const SectionHeader = ({ label, count, icon: Icon, isOpen, onToggle }) => (
  <div style={S.sectionHeader} onClick={onToggle}>
    <div style={S.sectionHeaderLeft}>
      <Icon size={16} color="var(--primary-blue)" />
      <span style={S.sectionTitle}>{label}</span>
      <span style={S.sectionCount}>{count}</span>
    </div>
    {isOpen ? <ChevronDown size={16} color="var(--text-muted)" /> : <ChevronRight size={16} color="var(--text-muted)" />}
  </div>
);

const CancelBtn = ({ onClick }) => (
  <button type="button" onClick={onClick} style={S.btnCancel}>
    <X size={14} /> Cancel
  </button>
);

const AdminAddManage = () => {
  const h = useAdminAddManage();
  const allExpanded = Object.values(h.expanded).every(Boolean);
  const isCollegeWorking = h.submittingSection === 'colleges';
  const isDeptWorking = h.submittingSection === 'departments';
  const isStaffWorking = h.submittingSection === 'staff';
  const isStudentWorking = h.submittingSection === 'students';
  const isAssWorking = h.submittingSection === 'assessments';

  // ── College Section ──────────────────────────────────────────
  const renderColleges = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="COLLEGES" count={h.colleges.length} icon={Building2}
        isOpen={h.expanded.colleges} onToggle={() => h.toggleSection('colleges')} />
      {h.expanded.colleges && (
        <div style={S.sectionBody}>
          <form onSubmit={h.handleCreateCollege} style={S.formRow}>
            <div>
              <label className="cyber-label">College ID</label>
              <input className="cyber-input" placeholder="e.g. CLG002"
                value={h.clgForm.collegeId}
                onChange={e => h.setClgForm(f => ({ ...f, collegeId: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">College Name</label>
              <input className="cyber-input" placeholder="e.g. ABC Engineering"
                value={h.clgForm.collegeName}
                onChange={e => h.setClgForm(f => ({ ...f, collegeName: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Location</label>
              <input className="cyber-input" placeholder="e.g. Coimbatore"
                value={h.clgForm.location}
                onChange={e => h.setClgForm(f => ({ ...f, location: e.target.value }))} />
            </div>
            <div style={S.formActions}>
              <button type="submit" className={isCollegeWorking ? '' : 'btn-neon'} style={isCollegeWorking ? S.btnLoading : { padding: '10px 20px' }} disabled={isCollegeWorking}>
                {isCollegeWorking ? <><div style={S.submitSpinner} /> Please wait...</> : (h.editingCollege ? 'Update College' : 'Create College')}
              </button>
              {h.editingCollege && <CancelBtn onClick={h.cancelEditCollege} />}
            </div>
          </form>
          <div style={S.tableWrapper}>
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Location</th><th>Status</th><th style={{ width: '70px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {h.colleges.length === 0 && <tr><td colSpan={5} style={S.editIndicator}>No colleges found</td></tr>}
                {h.colleges.map(c => (
                  <tr key={c.collegeId}>
                    <td style={{ fontFamily: 'var(--font-code)' }}>{c.collegeId}</td>
                    <td style={{ fontWeight: '500' }}>{c.collegeName}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{c.location}</td>
                    <td><span className="cyber-badge" style={S.filterBtn(c.status === 'active')}>{c.status}</span></td>
                    <td>
                      <div style={S.actionCol}>
                        <button onClick={() => h.startEditCollege(c)} style={S.btnEdit} title="Edit"><Edit3 size={14} /></button>
                        <button onClick={() => h.deleteCollege(c.collegeId)} style={S.btnDanger} title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  // ── Department Section ───────────────────────────────────────
  const renderDepartments = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="DEPARTMENTS" count={h.departments.length} icon={Building2}
        isOpen={h.expanded.departments} onToggle={() => h.toggleSection('departments')} />
      {h.expanded.departments && (
        <div style={S.sectionBody}>
          <form onSubmit={h.handleCreateDepartment} style={S.formRow}>
            <div>
              <label className="cyber-label">Department ID</label>
              <input className="cyber-input" placeholder="e.g. DEPT004"
                value={h.deptForm.departmentId}
                onChange={e => h.setDeptForm(f => ({ ...f, departmentId: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Department Name</label>
              <input className="cyber-input" placeholder="e.g. Mechanical Engineering"
                value={h.deptForm.departmentName}
                onChange={e => h.setDeptForm(f => ({ ...f, departmentName: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">College</label>
              <select className="cyber-select"
                value={h.deptForm.collegeId}
                onChange={e => h.setDeptForm(f => ({ ...f, collegeId: e.target.value }))}>
                <option value="">-- Select College --</option>
                {h.colleges.map(c => (
                  <option key={c.collegeId} value={c.collegeId}>{c.collegeName}</option>
                ))}
              </select>
            </div>
            <div style={S.formActions}>
              <button type="submit" className={isDeptWorking ? '' : 'btn-neon'} style={isDeptWorking ? S.btnLoading : { padding: '10px 20px' }} disabled={isDeptWorking}>
                {isDeptWorking ? <><div style={S.submitSpinner} /> Please wait...</> : (h.editingDept ? 'Update Department' : 'Create Department')}
              </button>
              {h.editingDept && <CancelBtn onClick={h.cancelEditDept} />}
            </div>
          </form>
          <div style={{ ...S.filterRow, justifyContent: 'flex-start', gap: '12px', marginBottom: '12px' }}>
            <label className="cyber-label" style={{ marginBottom: 0, whiteSpace: 'nowrap' }}>Filter by College:</label>
            <select className="cyber-select" style={{ width: '260px' }}
              value={h.deptCollegeFilter}
              onChange={e => h.setDeptCollegeFilter(e.target.value)}>
              <option value="">-- All Colleges --</option>
              {h.colleges.map(c => (
                <option key={c.collegeId} value={c.collegeId}>{c.collegeName}</option>
              ))}
            </select>
          </div>
          <div style={S.tableWrapper}>
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>College</th><th>Status</th><th style={{ width: '70px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {h.departmentsForTable.length === 0 && <tr><td colSpan={5} style={S.editIndicator}>No departments found for this college</td></tr>}
                {h.departmentsForTable.map(d => (
                  <tr key={d.departmentId}>
                    <td style={{ fontFamily: 'var(--font-code)' }}>{d.departmentId}</td>
                    <td style={{ fontWeight: '500' }}>{d.departmentName}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{h.colleges.find(c => c.collegeId === d.collegeId)?.collegeName || d.collegeId}</td>
                    <td><span className="cyber-badge" style={S.filterBtn(d.status === 'active')}>{d.status}</span></td>
                    <td>
                      <div style={S.actionCol}>
                        <button onClick={() => h.startEditDept(d)} style={S.btnEdit} title="Edit"><Edit3 size={14} /></button>
                        <button onClick={() => h.deleteDepartment(d.departmentId)} style={S.btnDanger} title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  // ── Staff Section ────────────────────────────────────────────
  const renderStaff = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="STAFF (HODs & Trainers)" count={h.staff.length} icon={Users}
        isOpen={h.expanded.staff} onToggle={() => h.toggleSection('staff')} />
      {h.expanded.staff && (
        <div style={S.sectionBody}>
          <form onSubmit={h.handleCreateStaff} style={S.formRow}>
            <div>
              <label className="cyber-label">Role</label>
              <select className="cyber-select"
                value={h.staffForm.role}
                onChange={e => h.setStaffForm(f => ({ ...f, role: e.target.value }))}>
                <option value="trainer">Trainer (Staff)</option>
                <option value="hod">HOD (Department Head)</option>
              </select>
            </div>
            <div>
              <label className="cyber-label">College</label>
              <select className="cyber-select"
                value={h.staffForm.college}
                onChange={e => h.setStaffForm(f => ({ ...f, college: e.target.value }))}>
                <option value="">-- Select College --</option>
                {h.colleges.map(c => (
                  <option key={c.collegeId} value={c.collegeName}>{c.collegeName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="cyber-label">Full Name</label>
              <input className="cyber-input" placeholder="e.g. Dr. Saxena"
                value={h.staffForm.name}
                onChange={e => h.setStaffForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Email</label>
              <input className="cyber-input" type="email" placeholder="staff@codegate.edu"
                value={h.staffForm.email}
                onChange={e => h.setStaffForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Password</label>
              <div style={S.pwdWrap}>
                <input className="cyber-input" type={h.showStaffPwd ? 'text' : 'password'} placeholder="staff123"
                  value={h.staffForm.password}
                  onChange={e => h.setStaffForm(f => ({ ...f, password: e.target.value }))} />
                <button type="button" style={S.pwdToggle} onClick={h.toggleStaffPwd}>
                  {h.showStaffPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="cyber-label">Phone</label>
              <input className="cyber-input" placeholder="e.g. 9876543210"
                value={h.staffForm.phone}
                onChange={e => h.setStaffForm(f => ({ ...f, phone: e.target.value }))} />
            </div>
            {h.staffForm.role === 'hod' ? (
              <div>
                <label className="cyber-label">Department</label>
                <select className="cyber-select"
                  value={h.staffForm.department}
                  onChange={e => h.setStaffForm(f => ({ ...f, department: e.target.value }))}>
                  <option value="">-- Select Dept --</option>
                  {h.deptOptions.map(d => (
                    <option key={d.departmentId}>{d.departmentName}</option>
                  ))}
                </select>
              </div>
            ) : (
              <>
                <div>
                  <label className="cyber-label">Specialization</label>
                  <input className="cyber-input" placeholder="e.g. Python, Java"
                    value={h.staffForm.specialization}
                    onChange={e => h.setStaffForm(f => ({ ...f, specialization: e.target.value }))} />
                </div>
                <div>
                  <label className="cyber-label">Experience (Years)</label>
                  <input className="cyber-input" type="number"
                    value={h.staffForm.experience}
                    onChange={e => h.setStaffForm(f => ({ ...f, experience: Number(e.target.value) }))} />
                </div>
              </>
            )}
            <div style={S.formActions}>
              <button type="submit" className={isStaffWorking ? '' : 'btn-neon'} style={isStaffWorking ? S.btnLoading : { padding: '10px 20px' }} disabled={isStaffWorking}>
                {isStaffWorking ? <><div style={S.submitSpinner} /> Please wait...</> : (h.editingStaff ? 'Update Staff' : 'Create Staff')}
              </button>
              {h.editingStaff && <CancelBtn onClick={h.cancelEditStaff} />}
            </div>
          </form>
          <div style={S.tableWrapper}>
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>College</th><th>Details</th><th style={{ width: '70px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {h.staff.length === 0 && <tr><td colSpan={7} style={S.editIndicator}>No staff found</td></tr>}
                {h.staff.map(s => (
                  <tr key={s.userId}>
                    <td style={{ fontFamily: 'var(--font-code)' }}>{s.userId}</td>
                    <td style={{ fontWeight: '500' }}>{s.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{s.email}</td>
                    <td><span className="cyber-badge" style={{
                      borderColor: s.role === 'hod' ? '#10b981' : '#f59e0b',
                      color: s.role === 'hod' ? '#10b981' : '#f59e0b',
                    }}>{s.role.toUpperCase()}</span></td>
                    <td style={{ color: 'var(--text-muted)' }}>{s.details?.college || 'N/A'}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                      {s.role === 'hod'
                        ? `Dept: ${s.details?.department || 'N/A'}`
                        : `Spec: ${(s.details?.specialization || ['']).join(', ')}`}
                    </td>
                    <td>
                      <div style={S.actionCol}>
                        <button onClick={() => h.startEditStaff(s)} style={S.btnEdit} title="Edit"><Edit3 size={14} /></button>
                        <button onClick={() => h.deleteStaff(s.userId)} style={S.btnDanger} title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  // ── Student Section ──────────────────────────────────────────
  const renderStudents = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="STUDENTS" count={h.students.length} icon={GraduationCap}
        isOpen={h.expanded.students} onToggle={() => h.toggleSection('students')} />
      {h.expanded.students && (
        <div style={S.sectionBody}>
          <form onSubmit={h.handleCreateStudent} style={S.formRow}>
            <div>
              <label className="cyber-label">College</label>
              <select className="cyber-select"
                value={h.studentForm.college}
                onChange={e => h.setStudentForm(f => ({ ...f, college: e.target.value, department: '', hod: '', trainer: '' }))}>
                <option value="">-- Select College --</option>
                {h.colleges.map(c => (
                  <option key={c.collegeId} value={c.collegeName}>{c.collegeName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="cyber-label">Department</label>
              <select className="cyber-select"
                value={h.studentForm.department}
                onChange={e => h.setStudentForm(f => ({ ...f, department: e.target.value }))}>
                <option value="">-- Select Dept --</option>
                {h.filteredDepts.map(d => (
                  <option key={d.departmentId}>{d.departmentName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="cyber-label">HOD</label>
              <select className="cyber-select"
                value={h.studentForm.hod}
                onChange={e => h.setStudentForm(f => ({ ...f, hod: e.target.value }))}>
                <option value="">-- Select HOD --</option>
                {h.hodsForCollege.map(s => (
                  <option key={s.userId} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="cyber-label">Trainer</label>
              <select className="cyber-select"
                value={h.studentForm.trainer}
                onChange={e => h.setStudentForm(f => ({ ...f, trainer: e.target.value }))}>
                <option value="">Optional Trainer</option>
                {h.trainersForCollege.map(s => (
                  <option key={s.userId} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="cyber-label">Roll Number</label>
              <input className="cyber-input" placeholder="e.g. CG-2026-51"
                value={h.studentForm.id}
                onChange={e => h.setStudentForm(f => ({ ...f, id: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Full Name</label>
              <input className="cyber-input" placeholder="e.g. Priyan Bose"
                value={h.studentForm.name}
                onChange={e => h.setStudentForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Email</label>
              <input className="cyber-input" type="email" placeholder="student@codegate.edu"
                value={h.studentForm.email}
                onChange={e => h.setStudentForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Password</label>
              <div style={S.pwdWrap}>
                <input className="cyber-input" type={h.showStudentPwd ? 'text' : 'password'} placeholder="student123"
                  value={h.studentForm.password}
                  onChange={e => h.setStudentForm(f => ({ ...f, password: e.target.value }))} />
                <button type="button" style={S.pwdToggle} onClick={h.toggleStudentPwd}>
                  {h.showStudentPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <div style={S.formActions}>
              <button type="submit" className={isStudentWorking ? '' : 'btn-neon'} style={isStudentWorking ? S.btnLoading : { padding: '10px 20px' }} disabled={isStudentWorking}>
                {isStudentWorking ? <><div style={S.submitSpinner} /> Please wait...</> : (h.editingStudent ? 'Update Student' : 'Create Student')}
              </button>
              {h.editingStudent && <CancelBtn onClick={h.cancelEditStudent} />}
            </div>
          </form>
          <div style={S.filterRow}>
            {['all', 'active', 'pending', 'whitelisted'].map(f => (
              <button key={f} onClick={() => h.setStudentFilter(f)}
                style={S.filterBtn(h.studentFilter === f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span style={{ marginLeft: '4px', opacity: 0.6 }}>
                  ({h.studentFilter === f ? h.filteredStudents.length : h.students.filter(s => {
                    if (f === 'all') return true;
                    if (f === 'active') return s.registered && s.status === 'active';
                    if (f === 'pending') return s.status === 'pending';
                    if (f === 'whitelisted') return !s.registered && s.status !== 'pending';
                    return true;
                  }).length})
                </span>
              </button>
            ))}
          </div>
          <div style={S.tableWrapper}>
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Email</th><th>College</th><th>Dept</th><th>Status</th><th style={{ width: '70px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {h.filteredStudents.length === 0 && <tr><td colSpan={7} style={S.editIndicator}>No students match this filter</td></tr>}
                {h.filteredStudents.map(s => (
                  <tr key={s.id}>
                    <td style={{ fontFamily: 'var(--font-code)' }}>{s.id}</td>
                    <td style={{ fontWeight: '500' }}>{s.name}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{s.email}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{s.college}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{s.department}</td>
                    <td>
                      <span className="cyber-badge" style={S.filterBtn(s.registered && s.status === 'active')}>
                        {s.registered && s.status === 'active' ? 'Active' : s.status === 'pending' ? 'Pending' : 'Whitelisted'}
                      </span>
                    </td>
                    <td>
                      <div style={S.actionCol}>
                        <button onClick={() => h.startEditStudent(s)} style={S.btnEdit} title="Edit"><Edit3 size={14} /></button>
                        <button onClick={() => h.deleteStudent(s.id)} style={S.btnDanger} title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  // ── Assessment Section ───────────────────────────────────────
  const renderAssessments = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="ASSESSMENTS" count={h.assessments.length} icon={ClipboardList}
        isOpen={h.expanded.assessments} onToggle={() => h.toggleSection('assessments')} />
      {h.expanded.assessments && (
        <div style={S.sectionBody}>
          <form onSubmit={h.handleCreateAssessment} style={S.formRow}>
            <div>
              <label className="cyber-label">Title</label>
              <input className="cyber-input" placeholder="e.g. Java Quiz"
                value={h.assForm.title}
                onChange={e => h.setAssForm(f => ({ ...f, title: e.target.value }))} />
            </div>
            <div>
              <label className="cyber-label">Type</label>
              <select className="cyber-select"
                value={h.assForm.type}
                onChange={e => h.setAssForm(f => ({ ...f, type: e.target.value }))}>
                <option value="Quiz">Quiz MCQ</option>
                <option value="Coding">Coding Sandbox Challenge</option>
              </select>
            </div>
            <div>
              <label className="cyber-label">Duration (min)</label>
              <input className="cyber-input" type="number"
                value={h.assForm.duration}
                onChange={e => h.setAssForm(f => ({ ...f, duration: Number(e.target.value) }))} />
            </div>
            <div>
              <label className="cyber-label">Total Marks</label>
              <input className="cyber-input" type="number"
                value={h.assForm.totalMarks}
                onChange={e => h.setAssForm(f => ({ ...f, totalMarks: Number(e.target.value) }))} />
            </div>
            <div style={S.formActions}>
              <button type="submit" className={isAssWorking ? '' : 'btn-neon'} style={isAssWorking ? S.btnLoading : { padding: '10px 20px' }} disabled={isAssWorking}>
                {isAssWorking ? <><div style={S.submitSpinner} /> Please wait...</> : (h.editingAss ? 'Update Assessment' : 'Create Assessment')}
              </button>
              {h.editingAss && <CancelBtn onClick={h.cancelEditAss} />}
            </div>
          </form>
          <div style={S.tableWrapper}>
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>ID</th><th>Title</th><th>Type</th><th>Duration</th><th>Marks</th><th>Status</th><th style={{ width: '70px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {h.assessments.length === 0 && <tr><td colSpan={7} style={S.editIndicator}>No assessments found</td></tr>}
                {h.assessments.map(a => (
                  <tr key={a.assessmentId}>
                    <td style={{ fontFamily: 'var(--font-code)' }}>{a.assessmentId}</td>
                    <td style={{ fontWeight: '500' }}>{a.title}</td>
                    <td><span className="cyber-badge" style={{
                      borderColor: a.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
                      color: a.type === 'Quiz' ? 'var(--primary-blue)' : 'var(--secondary-cyan)',
                    }}>{a.type}</span></td>
                    <td>{a.duration}m</td>
                    <td>{a.totalMarks}</td>
                    <td><span className="cyber-badge" style={S.filterBtn(a.status === 'active')}>{a.status}</span></td>
                    <td>
                      <div style={S.actionCol}>
                        <button onClick={() => h.startEditAss(a)} style={S.btnEdit} title="Edit"><Edit3 size={14} /></button>
                        <button onClick={() => h.deleteAss(a.assessmentId)} style={S.btnDanger} title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );

  // ── Bulk Upload Section ───────────────────────────────────────
  const renderBulkUpload = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="BULK UPLOAD" count="" icon={Upload}
        isOpen={h.expanded.bulk} onToggle={() => h.toggleSection('bulk')} />
      {h.expanded.bulk && (
        <div style={S.sectionBody}>
          <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading Bulk Upload...</div>}>
            <AdminBulkUpload />
          </Suspense>
        </div>
      )}
    </div>
  );

  // ── Question Bank Section ─────────────────────────────────────
  const renderQuestions = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="QUESTION BANK (Quiz & Coding)" count={''} icon={Database}
        isOpen={h.expanded.questions} onToggle={() => h.toggleSection('questions')} />
      {h.expanded.questions && (
        <div style={S.sectionBody}>
          <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading Question Bank...</div>}>
            <AdminQuestionBank />
          </Suspense>
        </div>
      )}
    </div>
  );

  // ── Module & Trainer Assignment Section ───────────────────────
  const renderAssign = () => (
    <div style={S.sectionCard}>
      <SectionHeader label="ASSIGN MODULES & TRAINERS" count={''} icon={BookOpenCheck}
        isOpen={h.expanded.assign} onToggle={() => h.toggleSection('assign')} />
      {h.expanded.assign && (
        <div style={S.sectionBody}>
          <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading Assignments...</div>}>
            <AdminAssignModules />
          </Suspense>
        </div>
      )}
    </div>
  );

  const renderLoader = () => (
    <div style={S.pageLoader}>
      <div style={S.spinner} />
      <div style={S.loadingText}>LOADING MANAGEMENT DATA...</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', maxWidth: '600px', marginTop: '10px' }}>
        {[1,2,3,4,5].map(i => (
          <div key={i} style={S.skeletonRow}>
            <div style={S.skeletonBar('30%')} />
            <div style={S.skeletonBar('45%')} />
            <div style={S.skeletonBar('15%')} />
            <div style={S.skeletonBar('10%')} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <style>{keyframesStyle}</style>
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div>
          <div className="cyber-badge" style={{ marginBottom: '6px' }}>
            <Cpu size={12} style={{ marginRight: '4px' }} /> ADD MANAGEMENT TERMINAL
          </div>
          <h1 className="page-title">Add <span>& Manage All Entities</span></h1>
        </div>
        <button onClick={h.toggleAll} style={S.collapseAll}>
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      {h.loading ? renderLoader() : (
        <>
          {renderColleges()}
          {renderDepartments()}
          {renderStaff()}
          {renderStudents()}
          {renderAssessments()}
          {renderQuestions()}
          {renderAssign()}
          {renderBulkUpload()}
        </>
      )}
    </div>
  );
};

export default AdminAddManage;
