import { useState, useMemo, useCallback } from 'react';

const useCascadeForm = ({ colleges, departments, staff, students }) => {
  const [selectedCollege, setSelectedCollege] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedHod, setSelectedHod] = useState('');
  const [selectedTrainer, setSelectedTrainer] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');

  const filteredDepartments = useMemo(() => {
    if (!selectedCollege) return departments || [];
    const collegeObj = (colleges || []).find(c =>
      c.collegeName === selectedCollege || c.collegeId === selectedCollege
    );
    if (!collegeObj) return [];
    return (departments || []).filter(d => d.collegeId === collegeObj.collegeId);
  }, [selectedCollege, colleges, departments]);

  const filteredHods = useMemo(() => {
    if (!selectedCollege) return [];
    return (staff || []).filter(s =>
      s.role === 'hod' &&
      (s.details?.college === selectedCollege || s.details?.collegeId === selectedCollege)
    );
  }, [selectedCollege, staff]);

  const filteredTrainers = useMemo(() => {
    if (!selectedCollege) return [];
    return (staff || []).filter(s =>
      s.role === 'trainer' &&
      (s.details?.college === selectedCollege || s.details?.collegeId === selectedCollege)
    );
  }, [selectedCollege, staff]);

  const handleCollegeChange = useCallback((college) => {
    setSelectedCollege(college);
    setSelectedDepartment('');
    setSelectedHod('');
    setSelectedTrainer('');
    setSelectedBatch('');
    setSelectedSection('');
    setSelectedSemester('');
  }, []);

  const handleDepartmentChange = useCallback((dept) => {
    setSelectedDepartment(dept);
  }, []);

  const handleHodChange = useCallback((hod) => {
    setSelectedHod(hod);
  }, []);

  const handleTrainerChange = useCallback((trainer) => {
    setSelectedTrainer(trainer);
  }, []);

  const resetForm = useCallback(() => {
    setSelectedCollege('');
    setSelectedDepartment('');
    setSelectedHod('');
    setSelectedTrainer('');
    setSelectedBatch('');
    setSelectedSection('');
    setSelectedSemester('');
  }, []);

  return {
    selectedCollege, setSelectedCollege: handleCollegeChange,
    selectedDepartment, setSelectedDepartment: handleDepartmentChange,
    selectedHod, setSelectedHod: handleHodChange,
    selectedTrainer, setSelectedTrainer: handleTrainerChange,
    selectedBatch, setSelectedBatch,
    selectedSection, setSelectedSection,
    selectedSemester, setSelectedSemester,
    filteredDepartments,
    filteredHods,
    filteredTrainers,
    resetForm,
  };
};

export default useCascadeForm;
