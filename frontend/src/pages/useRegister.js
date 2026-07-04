import React, { useState, useContext, useEffect } from 'react';
import { DataContext } from '../context';

const useRegister = ({ setCurrentPage }) => {
  const { registerStudent, registerDirectStudent, departments, colleges, students } = useContext(DataContext);

  const [regType, setRegType] = useState('whitelist');
  const [rollNo, setRollNo] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(departments[0]);
  const [college, setCollege] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (colleges && colleges.length > 0 && !college) {
      setCollege(colleges[0].collegeName);
    }
  }, [colleges, college]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!rollNo || !name || !email || !password) {
      setError('Please fill in all details.');
      return;
    }
    let res;
    if (regType === 'whitelist') {
      res = await registerStudent(rollNo.trim(), name.trim(), email.trim(), department, password);
    } else {
      if (!college) {
        setError('Please select a college.');
        return;
      }
      res = await registerDirectStudent(rollNo.trim(), name.trim(), email.trim(), college, department, password);
    }
    if (res.success) {
      setSuccess(res.message || `Registration successful! Student ${name} is authorized.`);
      setTimeout(() => setCurrentPage('login'), 2500);
    } else {
      setError(res.message);
    }
  };

  const unregistered = students.filter(s => !s.registered).slice(0, 4);

  return {
    regType, setRegType, rollNo, setRollNo, name, setName,
    email, setEmail, department, setDepartment, college, setCollege,
    password, setPassword, error, success, handleRegister,
    departments, colleges, unregistered,
  };
};

export default useRegister;
