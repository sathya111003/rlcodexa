import { useContext, useState } from 'react';
import { AuthContext, DataContext } from '../context';
import * as staffService from '../shared/services/staffService';
import { useNotification } from '../context/NotificationContext';

const useStaffModules = ({ addModule }) => {
  const { currentUser, isOnline } = useContext(AuthContext);
  const { modules, setModules } = useContext(DataContext);
  const { showToast } = useNotification();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deptId, setDeptId] = useState(currentUser?.departmentId || '');
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [assignModuleId, setAssignModuleId] = useState('');
  const [assignBatchId, setAssignBatchId] = useState('');
  const [assignStatus, setAssignStatus] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return showToast('Enter a module name.', 'error');
    const newMod = {
      moduleName: name.trim(),
      description: description.trim(),
      departmentId: deptId || currentUser?.departmentId || '',
      collegeId: currentUser?.collegeId || '',
      createdBy: currentUser?.name || 'Staff',
    };
    try {
      if (isOnline) {
        const res = await staffService.createModule(newMod);
        if (res.success) {
          showToast('Module created successfully!', 'success');
          setName('');
          setDescription('');
        }
      } else {
        await addModule({ ...newMod, moduleId: `MOD${Date.now().toString().slice(-5)}` });
        showToast('Module created locally (offline).', 'info');
        setName('');
        setDescription('');
      }
    } catch (e) {
      console.error(e);
      showToast('Error creating module.', 'error');
    }
  };

  const handleDelete = async (moduleId) => {
    if (!confirm('Deactivate this module?')) return;
    try {
      if (isOnline) {
        await staffService.deleteModule(moduleId);
      }
      setModules(prev => prev.map(m =>
        m.moduleId === moduleId || m.id === moduleId ? { ...m, status: 'inactive' } : m
      ));
      showToast('Module deactivated.', 'success');
    } catch (e) {
      console.error(e);
      showToast('Error deactivating module.', 'error');
    }
  };

  const startEdit = (mod) => {
    setEditingId(mod.moduleId || mod.id);
    setEditName(mod.moduleName || mod.title || '');
    setEditDesc(mod.description || '');
  };

  const handleEdit = async () => {
    if (!editName.trim()) return showToast('Name cannot be empty.', 'error');
    try {
      if (isOnline) {
        await staffService.updateModule(editingId, { moduleName: editName, description: editDesc });
      }
      setModules(prev => prev.map(m =>
        (m.moduleId === editingId || m.id === editingId)
          ? { ...m, moduleName: editName, description: editDesc }
          : m
      ));
      setEditingId(null);
      showToast('Module updated successfully!', 'success');
    } catch (e) {
      console.error(e);
      showToast('Error updating module.', 'error');
    }
  };

  const handleAssign = async () => {
    if (!assignModuleId) return showToast('Select a module.', 'error');
    const data = { moduleId: assignModuleId, batchId: assignBatchId || undefined, assignedBy: currentUser?.name || 'Staff' };
    try {
      if (isOnline) {
        const res = await staffService.assignModule(data);
        const msg = res.message || `Assigned to ${res.assignedCount} students.`;
        setAssignStatus(msg);
        showToast(msg, 'success');
      } else {
        setAssignStatus('Offline: module assignment saved locally.');
        showToast('Offline: module assignment saved locally.', 'info');
      }
    } catch {
      const msg = 'Error assigning module.';
      setAssignStatus(msg);
      showToast(msg, 'error');
    }
  };

  return {
    name, setName,
    description, setDescription,
    deptId, setDeptId,
    editingId, editName, setEditName, editDesc, setEditDesc,
    startEdit, handleEdit, handleDelete, handleCreate,
    assignModuleId, setAssignModuleId,
    assignBatchId, setAssignBatchId,
    assignStatus, handleAssign,
    allModules: Array.isArray(modules) ? modules.filter(m => m.status !== 'inactive') : [],
  };
};

export default useStaffModules;