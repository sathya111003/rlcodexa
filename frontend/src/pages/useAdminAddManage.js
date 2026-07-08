import { useState, useEffect, useMemo, useCallback, useContext } from 'react';
import { AuthContext, DataContext } from '../context';
import * as adminService from '../shared/services/adminService';
import { useNotification } from '../context/NotificationContext';
import { mockColleges, mockDepartments, mockStaff, mockStudents, mockAssessments } from '../data/adminMockData';

const INIT_CLG = { collegeId: '', collegeName: '', location: '' };
const INIT_DEPT = { departmentId: '', departmentName: '', collegeId: '' };
const INIT_STAFF = { role: 'trainer', name: '', email: '', password: 'staff123', phone: '', department: '', specialization: '', experience: 3, college: '' };
const INIT_STUDENT = { college: '', department: '', hod: '', trainer: '', id: '', name: '', email: '', password: 'student123' };
const INIT_ASS = { title: '', type: 'Quiz', duration: 30, totalMarks: 100 };

const useAdminAddManage = () => {
  const { isOnline } = useContext(AuthContext);
  const { departments: ctxDepts, modules, setDepartments, setModules, setColleges: setCtxColleges, refreshData } = useContext(DataContext);
  const { showToast } = useNotification();

  // ── Data Arrays ──────────────────────────────────────────────
  const [colleges, setColleges] = useState([]);
  const [departments, setDepartmentsLocal] = useState([]);
  const [staff, setStaff] = useState([]);
  const [students, setStudents] = useState([]);
  const [assessments, setAssessments] = useState([]);

  // ── Form States ──────────────────────────────────────────────
  const [clgForm, setClgForm] = useState(INIT_CLG);
  const [deptForm, setDeptForm] = useState(INIT_DEPT);
  const [staffForm, setStaffForm] = useState(INIT_STAFF);
  const [studentForm, setStudentForm] = useState(INIT_STUDENT);
  const [assForm, setAssForm] = useState(INIT_ASS);

  // ── Editing IDs ──────────────────────────────────────────────
  const [editingCollege, setEditingCollege] = useState(null);
  const [editingDept, setEditingDept] = useState(null);
  const [deptCollegeFilter, setDeptCollegeFilter] = useState('');
  const [editingStaff, setEditingStaff] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editingAss, setEditingAss] = useState(null);

  // ── Section Expand ───────────────────────────────────────────
  const [expanded, setExpanded] = useState({ colleges: true, departments: true, staff: true, students: true, assessments: true, bulk: true });

  // ── Student Filter ───────────────────────────────────────────
  const [studentFilter, setStudentFilter] = useState('all');

  // ── Loading States ───────────────────────────────────────────
  const [loading, setLoading] = useState(true);
  const [submittingSection, setSubmittingSection] = useState(null); // 'colleges' | 'departments' | 'staff' | 'students' | 'assessments' | null

  // ── Password Visibility ──────────────────────────────────────
  const [showStaffPwd, setShowStaffPwd] = useState(false);
  const [showStudentPwd, setShowStudentPwd] = useState(false);
  const toggleStaffPwd = () => setShowStaffPwd(p => !p);
  const toggleStudentPwd = () => setShowStudentPwd(p => !p);

  // ── Online Fetch ─────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    if (isOnline) {
      try {
        const [c, d, s, st, a] = await Promise.all([
          adminService.fetchColleges(),
          adminService.fetchDepartments(),
          adminService.fetchStaff(),
          adminService.fetchStudents(),
          adminService.fetchSyslogs(),
        ].map(p => p.catch(() => null)));
        if (c) setColleges(c);
        if (d) setDepartmentsLocal(d);
        if (s) setStaff(s);
        if (st) setStudents(st);
      } catch { /* fallback to offline */ }
    }
    setLoading(false);
  }, [isOnline]);

  useEffect(() => {
    if (isOnline) fetchData();
    else {
      setColleges(mockColleges);
      setDepartmentsLocal(mockDepartments);
      setStaff(mockStaff);
      setStudents(mockStudents);
      setAssessments(mockAssessments);
      setLoading(false);
    }
  }, [isOnline, fetchData]);

  // ── Cascading Helpers ────────────────────────────────────────
  const filteredDepts = useMemo(() => {
    const colId = colleges.find(c => c.collegeName === (studentForm.college || staffForm.college || clgForm.collegeName))?.collegeId;
    if (!colId) return [];
    return departments.filter(d => d.collegeId === colId);
  }, [studentForm.college, staffForm.college, clgForm.collegeName, colleges, departments]);

  const departmentsForTable = useMemo(() => {
    if (!deptCollegeFilter) return departments;
    return departments.filter(d => d.collegeId === deptCollegeFilter);
  }, [departments, deptCollegeFilter]);

  const hodsForCollege = useMemo(() => {
    if (!studentForm.college) return [];
    return staff.filter(s => s.role === 'hod' && (s.details?.college === studentForm.college));
  }, [studentForm.college, staff]);

  const trainersForCollege = useMemo(() => {
    if (!studentForm.college) return [];
    return staff.filter(s => s.role === 'trainer' && (s.details?.college === studentForm.college));
  }, [studentForm.college, staff]);

  const deptOptions = useMemo(() => {
    if (!staffForm.college) return departments;
    const colId = colleges.find(c => c.collegeName === staffForm.college)?.collegeId;
    return departments.filter(d => d.collegeId === colId);
  }, [staffForm.college, colleges, departments]);

  const filteredStudents = useMemo(() => {
    if (studentFilter === 'all') return students;
    if (studentFilter === 'active') return students.filter(s => s.registered && s.status === 'active');
    if (studentFilter === 'pending') return students.filter(s => s.status === 'pending');
    if (studentFilter === 'whitelisted') return students.filter(s => !s.registered && s.status !== 'pending');
    return students;
  }, [students, studentFilter]);

  // ── Update Array Helper ──────────────────────────────────────
  const updateInArray = (arr, idField, id, updated) =>
    arr.map(item => item[idField] === id ? { ...item, ...updated } : item);

  // ── Toast Wrapper for Online/Offline ─────────────────────────
  const callWithFallback = async (section, label, onlineFn, offlineFn) => {
    setSubmittingSection(section);
    if (isOnline) {
      try {
        const res = await onlineFn();
        if (res?.success !== false) {
          showToast(`${label} successful`, 'success');
          fetchData();
        } else {
          showToast(res?.message || `${label} failed`, 'error');
        }
      } catch {
        showToast(`Error: ${label} — server unreachable, using offline`, 'warn');
        offlineFn();
      }
    } else {
      offlineFn();
      showToast(`${label} (offline)`, 'info');
    }
    setSubmittingSection(null);
  };

  // ═══════════════════════════════════════════════════════════════
  //  COLLEGES
  // ═══════════════════════════════════════════════════════════════
  const handleCreateCollege = async (e) => {
    e.preventDefault();
    if (!clgForm.collegeId || !clgForm.collegeName || !clgForm.location)
      return showToast('Fill in all college fields.', 'error');
    if (editingCollege) {
      await callWithFallback('colleges',
        'College update',
        () => adminService.updateCollege(editingCollege, clgForm),
        () => {
          setColleges(prev => updateInArray(prev, 'collegeId', editingCollege, {
            collegeName: clgForm.collegeName, location: clgForm.location,
          }));
          setEditingCollege(null); setClgForm(INIT_CLG);
        }
      );
    } else {
      await callWithFallback('colleges',
        'College creation',
        () => adminService.createCollege(clgForm),
        () => {
          setColleges(prev => [...prev, { ...clgForm, status: 'active', createdAt: new Date().toISOString() }]);
          setClgForm(INIT_CLG);
        }
      );
    }
  };

  const startEditCollege = (college) => {
    setClgForm({ collegeId: college.collegeId, collegeName: college.collegeName, location: college.location });
    setEditingCollege(college.collegeId);
  };
  const cancelEditCollege = () => { setClgForm(INIT_CLG); setEditingCollege(null); };
  const deleteCollege = (id) => {
    if (!confirm('Delete this college and all associated data?')) return;
    callWithFallback('colleges',
      'College deletion',
      () => adminService.deleteCollege(id),
      () => setColleges(prev => prev.filter(c => c.collegeId !== id))
    );
  };

  // ═══════════════════════════════════════════════════════════════
  //  DEPARTMENTS
  // ═══════════════════════════════════════════════════════════════
  const handleCreateDepartment = async (e) => {
    e.preventDefault();
    if (!deptForm.departmentId || !deptForm.departmentName)
      return showToast('Fill in all department fields.', 'error');
    if (editingDept) {
      await callWithFallback('departments',
        'Department update',
        () => adminService.updateDepartment(editingDept, deptForm),
        () => {
          setDepartmentsLocal(prev => updateInArray(prev, 'departmentId', editingDept, {
            departmentName: deptForm.departmentName, collegeId: deptForm.collegeId,
          }));
          setEditingDept(null); setDeptForm(INIT_DEPT);
        }
      );
    } else {
      await callWithFallback('departments',
        'Department creation',
        () => adminService.createDepartment(deptForm),
        () => {
          setDepartmentsLocal(prev => [...prev, { ...deptForm, status: 'active' }]);
          setDeptForm(INIT_DEPT);
        }
      );
    }
  };

  const startEditDept = (dept) => {
    setDeptForm({ departmentId: dept.departmentId, departmentName: dept.departmentName, collegeId: dept.collegeId || '' });
    setEditingDept(dept.departmentId);
  };
  const cancelEditDept = () => { setDeptForm(INIT_DEPT); setEditingDept(null); };
  const deleteDepartment = (id) => {
    if (!confirm('Delete this department?')) return;
    callWithFallback('departments',
      'Department deletion',
      () => adminService.deleteDepartment(id),
      () => setDepartmentsLocal(prev => prev.filter(d => d.departmentId !== id))
    );
  };

  // ═══════════════════════════════════════════════════════════════
  //  STAFF (HOD + Trainer)
  // ═══════════════════════════════════════════════════════════════
  const handleCreateStaff = async (e) => {
    e.preventDefault();
    if (!staffForm.name || !staffForm.email || !staffForm.password)
      return showToast('Fill in name, email, and password.', 'error');
    const payload = {
      name: staffForm.name, email: staffForm.email, password: staffForm.password,
      role: staffForm.role, phone: staffForm.phone,
      college: staffForm.college || (colleges[0]?.collegeName || 'ABC Engineering College'),
      department: staffForm.department,
      specialization: staffForm.specialization, experience: staffForm.experience,
    };
    if (editingStaff) {
      await callWithFallback('staff',
        'Staff update',
        () => adminService.updateStaff(editingStaff, payload),
        () => {
          setStaff(prev => updateInArray(prev, 'userId', editingStaff, {
            name: staffForm.name, email: staffForm.email, role: staffForm.role,
            phone: staffForm.phone,
            details: { department: staffForm.department, specialization: [staffForm.specialization], college: staffForm.college, experience: staffForm.experience },
          }));
          setEditingStaff(null); setStaffForm(INIT_STAFF);
        }
      );
    } else {
      await callWithFallback('staff',
        'Staff creation',
        () => adminService.createStaff(payload),
        () => {
          setStaff(prev => [...prev, {
            userId: 'USR' + Math.floor(1000 + Math.random() * 9000),
            name: staffForm.name, email: staffForm.email, role: staffForm.role,
            status: 'active', phone: staffForm.phone,
            details: { department: staffForm.department, specialization: [staffForm.specialization], college: staffForm.college, experience: staffForm.experience },
          }]);
          setStaffForm(INIT_STAFF);
        }
      );
    }
  };

  const startEditStaff = (s) => {
    setStaffForm({
      role: s.role, name: s.name, email: s.email, password: '',
      phone: s.phone || '', department: s.details?.department || '',
      specialization: (s.details?.specialization || [''])[0],
      experience: s.details?.experience || 3,
      college: s.details?.college || '',
    });
    setEditingStaff(s.userId);
  };
  const cancelEditStaff = () => { setStaffForm(INIT_STAFF); setEditingStaff(null); };
  const deleteStaff = (id) => {
    if (!confirm('Delete this staff account?')) return;
    callWithFallback('staff',
      'Staff deletion',
      () => adminService.deleteStaff(id),
      () => setStaff(prev => prev.filter(s => s.userId !== id))
    );
  };

  // ═══════════════════════════════════════════════════════════════
  //  STUDENTS
  // ═══════════════════════════════════════════════════════════════
  const handleCreateStudent = async (e) => {
    e.preventDefault();
    if (!studentForm.college || !studentForm.department || !studentForm.id || !studentForm.name || !studentForm.email || !studentForm.password)
      return showToast('Please complete all student fields.', 'error');
    if (editingStudent) {
      await callWithFallback('students',
        'Student update',
        () => adminService.updateStudent(editingStudent, {
          name: studentForm.name, email: studentForm.email,
          college: studentForm.college, department: studentForm.department,
          hodId: studentForm.hod, trainerId: studentForm.trainer,
        }),
        () => {
          setStudents(prev => updateInArray(prev, 'id', editingStudent, {
            name: studentForm.name, email: studentForm.email,
            college: studentForm.college, department: studentForm.department,
            hod: studentForm.hod, trainer: studentForm.trainer,
          }));
          setEditingStudent(null); setStudentForm(INIT_STUDENT);
        }
      );
    } else {
      const studentId = studentForm.id.toUpperCase();
      const newStudent = {
        id: studentId, name: studentForm.name,
        email: studentForm.email, password: studentForm.password,
        college: studentForm.college, department: studentForm.department,
        hod: studentForm.hod, trainer: studentForm.trainer,
        registered: true, status: 'active',
        completedQuiz: false, quizScore: 0, completedCoding: false, codingScore: 0,
        points: 0, level: 'Beginner', infractionCount: 0,
      };
      const apiPayload = {
        studentId, name: studentForm.name,
        email: studentForm.email, password: studentForm.password,
        college: studentForm.college, department: studentForm.department,
        hodId: studentForm.hod || '', trainerId: studentForm.trainer || '',
      };
      await callWithFallback('students',
        'Student creation',
        () => adminService.createStudent(apiPayload),
        () => {
          setStudents(prev => [...prev, newStudent]);
          setStudentForm(INIT_STUDENT);
        }
      );
    }
  };

  const startEditStudent = (s) => {
    setStudentForm({
      college: s.college || '', department: s.department || '',
      hod: s.hod || '', trainer: s.trainer || '',
      id: s.id, name: s.name, email: s.email, password: '',
    });
    setEditingStudent(s.id);
  };
  const cancelEditStudent = () => { setStudentForm(INIT_STUDENT); setEditingStudent(null); };
  const deleteStudent = (id) => {
    if (!confirm('Delete this student?')) return;
    callWithFallback('students',
      'Student deletion',
      () => adminService.deleteStudent(id),
      () => setStudents(prev => prev.filter(s => s.id !== id))
    );
  };

  // ═══════════════════════════════════════════════════════════════
  //  ASSESSMENTS
  // ═══════════════════════════════════════════════════════════════
  const handleCreateAssessment = async (e) => {
    e.preventDefault();
    if (!assForm.title) return showToast('Fill in assessment title.', 'error');
    if (editingAss) {
      await callWithFallback('assessments',
        'Assessment update',
        () => adminService.updateAssessment?.(editingAss, assForm),
        () => {
          setAssessments(prev => updateInArray(prev, 'assessmentId', editingAss, {
            title: assForm.title, type: assForm.type,
            duration: assForm.duration, totalMarks: assForm.totalMarks,
          }));
          setEditingAss(null); setAssForm(INIT_ASS);
        }
      );
    } else {
      await callWithFallback('assessments',
        'Assessment creation',
        () => adminService.createAssessment?.({
          title: assForm.title, type: assForm.type,
          duration: assForm.duration, totalMarks: assForm.totalMarks,
        }),
        () => {
          setAssessments(prev => [...prev, {
            assessmentId: 'ASM' + Math.floor(100 + Math.random() * 900),
            ...assForm, status: 'active',
          }]);
          setAssForm(INIT_ASS);
        }
      );
    }
  };

  const startEditAss = (a) => {
    setAssForm({ title: a.title, type: a.type, duration: a.duration, totalMarks: a.totalMarks });
    setEditingAss(a.assessmentId);
  };
  const cancelEditAss = () => { setAssForm(INIT_ASS); setEditingAss(null); };
  const deleteAss = (id) => {
    if (!confirm('Delete this assessment?')) return;
    callWithFallback('assessments',
      'Assessment deletion',
      () => adminService.deleteAssessment?.(id),
      () => setAssessments(prev => prev.filter(a => a.assessmentId !== id))
    );
  };

  // ── Collapse All Toggle ──────────────────────────────────────
  const toggleSection = (key) => setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  const toggleAll = () => {
    const allExpanded = Object.values(expanded).every(Boolean);
    const newState = { colleges: !allExpanded, departments: !allExpanded, staff: !allExpanded, students: !allExpanded, assessments: !allExpanded, bulk: !allExpanded };
    setExpanded(newState);
  };

  return {
    // Data
    colleges, departments, staff, students, assessments,
    // Form states
    clgForm, setClgForm, deptForm, setDeptForm,
    staffForm, setStaffForm, studentForm, setStudentForm,
    assForm, setAssForm,
    // Editing
    editingCollege, editingDept, editingStaff, editingStudent, editingAss,
    // Collapse
    expanded, toggleSection, toggleAll,
    // Cascading
    filteredDepts, hodsForCollege, trainersForCollege, deptOptions,
    departmentsForTable, deptCollegeFilter, setDeptCollegeFilter,
    // Student filter
    studentFilter, setStudentFilter, filteredStudents,
    // CRUD handlers
    handleCreateCollege, startEditCollege, cancelEditCollege, deleteCollege,
    handleCreateDepartment, startEditDept, cancelEditDept, deleteDepartment,
    handleCreateStaff, startEditStaff, cancelEditStaff, deleteStaff,
    handleCreateStudent, startEditStudent, cancelEditStudent, deleteStudent,
    handleCreateAssessment, startEditAss, cancelEditAss, deleteAss,
    // Loading
    loading, submittingSection,
    // Password visibility
    showStaffPwd, showStudentPwd, toggleStaffPwd, toggleStudentPwd,
  };
};

export default useAdminAddManage;
