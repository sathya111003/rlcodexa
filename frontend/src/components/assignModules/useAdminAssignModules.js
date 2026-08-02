import { useState, useEffect, useCallback, useContext } from 'react';
import { AuthContext } from '../../context';
import * as adminService from '../../shared/services/adminService';
import { useNotification } from '../../context/NotificationContext';

const useAdminAssignModules = () => {
  const { isOnline } = useContext(AuthContext);
  const { showToast } = useNotification();

  const [modules, setModules] = useState([]);
  const [batches, setBatches] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [students, setStudents] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);

  const [moduleId, setModuleId] = useState('');
  const [batchId, setBatchId] = useState('');
  const [trainerId, setTrainerId] = useState('');
  const [selected, setSelected] = useState([]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [mods, batches, trainers, studs, assigns] = await Promise.all([
        adminService.fetchModules(),
        adminService.fetchBatches(),
        adminService.fetchTrainers(),
        adminService.fetchStudents(),
        adminService.fetchModuleAssignments(),
      ].map(p => p.catch(() => null)));
      if (mods) setModules(mods);
      if (batches) setBatches(batches);
      if (trainers) setTrainers(trainers);
      if (studs) setStudents(studs);
      if (assigns) setAssignments(assigns);
    } catch { /* fallback */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isOnline) load();
    else { setLoading(false); setModules([]); setStudents([]); }
  }, [isOnline, load]);

  const activeStudents = students.filter(s => s.registered && s.status === 'active');

  const toggleStudent = (id) => {
    setSelected(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  const toggleAll = () => {
    setSelected(prev => (prev.length === activeStudents.length ? [] : activeStudents.map(s => s.id)));
  };

  const handleAssignModule = async (e) => {
    e.preventDefault();
    if (!moduleId) return showToast('Select a module first.');
    if (!selected.length && !batchId) return showToast('Select at least one student or a batch.');
    setWorking(true);
    try {
      await adminService.assignModules({ moduleId, studentIds: selected.length ? selected : undefined, batchId: batchId || undefined, assignedBy: 'admin' });
      showToast('Module assigned to students.');
      setSelected([]);
      await load();
    } catch {
      showToast('Failed to assign module.');
    }
    setWorking(false);
  };

  const handleAssignTrainer = async (e) => {
    e.preventDefault();
    if (!trainerId) return showToast('Select a trainer first.');
    if (!selected.length) return showToast('Select at least one student.');
    setWorking(true);
    try {
      await adminService.assignTrainerToStudents({ trainerId, studentIds: selected });
      showToast('Trainer assigned to students.');
      setSelected([]);
      await load();
    } catch {
      showToast('Failed to assign trainer.');
    }
    setWorking(false);
  };

  return {
    modules, batches, trainers, students, activeStudents, assignments, loading, working,
    moduleId, setModuleId, batchId, setBatchId, trainerId, setTrainerId,
    selected, toggleStudent, toggleAll, handleAssignModule, handleAssignTrainer,
  };
};

export default useAdminAssignModules;
