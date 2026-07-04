import { get } from './api';

export const fetchReports = (department) =>
  get(`/hod/reports?department=${encodeURIComponent(department)}`);

export const fetchInfractions = (department) =>
  get(`/hod/infractions?department=${encodeURIComponent(department)}`);

export const fetchTrainers = (department) =>
  get(`/hod/trainers?department=${encodeURIComponent(department)}`);

export const fetchStudents = (department) =>
  get(`/hod/students?department=${encodeURIComponent(department)}`);

export const fetchAssessmentReports = (department) =>
  get(`/hod/assessment-reports?department=${encodeURIComponent(department)}`);

export const fetchProgress = (department) =>
  get(`/hod/progress?department=${encodeURIComponent(department)}`);
