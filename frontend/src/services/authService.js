import { fetchBackendStatus, register, registerDirect, login, logout } from '../shared/services/authService';
import {
  fetchStudents,
  fetchSyslogs,
  fetchColleges,
  fetchDepartments,
  fetchBatches,
  fetchSections,
  fetchSemesters,
} from '../shared/services/adminService';
import { fetchModules } from '../shared/services/moduleService';
import { saveCompletedModule } from '../shared/services/quizService';

export {
  fetchBackendStatus,
  fetchStudents,
  fetchSyslogs,
  fetchColleges,
  fetchDepartments,
  fetchBatches,
  fetchSections,
  fetchSemesters,
  fetchModules,
  register,
  registerDirect,
  login,
  logout,
  saveCompletedModule,
};
