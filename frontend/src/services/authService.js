import { fetchBackendStatus, register, registerDirect, login, logout } from '../shared/services/authService';
import {
  fetchStudents,
  fetchSyslogs,
  fetchColleges,
  fetchDepartments,
  fetchBatches,
  fetchSections,
  fetchSemesters,
  fetchAnalytics,
} from '../shared/services/adminService';
import { fetchModules } from '../shared/services/moduleService';
import { saveCompletedModule } from '../shared/services/quizService';
import {
  sendMessage,
  fetchThreads,
  fetchThread,
  markRead,
  markThreadRead,
  fetchUnreadCount,
  fetchTrainerStudents,
  fetchStudentTrainer,
} from '../shared/services/messageService';

export {
  fetchBackendStatus,
  fetchStudents,
  fetchSyslogs,
  fetchColleges,
  fetchDepartments,
  fetchBatches,
  fetchSections,
  fetchSemesters,
  fetchAnalytics,
  fetchModules,
  register,
  registerDirect,
  login,
  logout,
  saveCompletedModule,
  sendMessage,
  fetchThreads,
  fetchThread,
  markRead,
  markThreadRead,
  fetchUnreadCount,
  fetchTrainerStudents,
  fetchStudentTrainer,
};
