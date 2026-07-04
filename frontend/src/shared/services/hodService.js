import { get } from './api';

export const fetchReports = (department) =>
  get(`/hod/reports?department=${encodeURIComponent(department)}`);

export const fetchInfractions = (department) =>
  get(`/hod/infractions?department=${encodeURIComponent(department)}`);
