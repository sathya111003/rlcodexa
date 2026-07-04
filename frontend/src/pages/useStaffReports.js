import { useState, useEffect, useMemo } from 'react';
import * as staffService from '../shared/services/staffService';

const useStaffReports = ({ departments, students, currentUser, isOnline }) => {
  const [activeReportTab, setActiveReportTab] = useState('student');
  const [selectedReportStudent, setSelectedReportStudent] = useState('');
  const [selectedReportAssessment, setSelectedReportAssessment] = useState('');
  const [reportDept, setReportDept] = useState('');
  const [performanceData, setPerformanceData] = useState([]);
  const [assessmentResults, setAssessmentResults] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);

  useEffect(() => {
    if (departments.length > 0 && !reportDept) {
      const trainerDept = currentUser?.department;
      if (trainerDept && departments.some(d => d.departmentName === trainerDept)) {
        setReportDept(trainerDept);
      } else {
        setReportDept(departments[0].departmentName);
      }
    }
  }, [departments, currentUser, reportDept]);

  useEffect(() => {
    if (students.length > 0 && !selectedReportStudent) {
      setSelectedReportStudent(students[0]?.id || '');
    }
  }, [students, selectedReportStudent]);

  const loadReports = async () => {
    setReportsLoading(true);
    if (isOnline) {
      try {
        const results = await staffService.fetchAssessmentResults();
        setAssessmentResults(Array.isArray(results) ? results : []);
        const subs = await staffService.fetchTrainerSubmissions();
        setPerformanceData(Array.isArray(subs) ? subs : []);
      } catch (e) { console.error("Error loading reports:", e); }
    } else {
      setPerformanceData([]);
      setAssessmentResults([]);
    }
    setReportsLoading(false);
  };

  useEffect(() => {
    loadReports();
  }, [isOnline, activeReportTab]);

  const filteredDeptStudents = useMemo(() => {
    return students.filter(s =>
      s.department === reportDept || !reportDept
    );
  }, [students, reportDept]);

  const studentPerformance = useMemo(() => {
    if (!selectedReportStudent) return [];
    return performanceData.filter(p => p.studentId === selectedReportStudent);
  }, [performanceData, selectedReportStudent]);

  const studentResults = useMemo(() => {
    if (!selectedReportStudent) return [];
    return assessmentResults.filter(r => r.studentId === selectedReportStudent);
  }, [assessmentResults, selectedReportStudent]);

  const deptResults = useMemo(() => {
    return assessmentResults.filter(r => {
      if (!reportDept) return true;
      return r.department === reportDept;
    });
  }, [assessmentResults, reportDept]);

  return {
    activeReportTab, setActiveReportTab,
    selectedReportStudent, setSelectedReportStudent,
    selectedReportAssessment, setSelectedReportAssessment,
    reportDept, setReportDept,
    performanceData, assessmentResults,
    studentPerformance, studentResults,
    deptResults, filteredDeptStudents,
    reportsLoading,
  };
};

export default useStaffReports;