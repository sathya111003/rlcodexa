import React, { useState, useContext } from 'react';
import { DataContext } from '../context';

const useLogin = ({ setCurrentPage }) => {
  const { loginStudent } = useContext(DataContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [streakPopup, setStreakPopup] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter both your email and password.');
      return;
    }
    const res = loginStudent(email.trim(), password, role);
    if (res.success) {
      if (res.rewardAdded) {
        setStreakPopup(true);
        setTimeout(() => {
          setStreakPopup(false);
          setCurrentPage('dashboard');
        }, 2500);
      } else {
        setCurrentPage('dashboard');
      }
    } else {
      setError(res.message);
    }
  };

  return { email, setEmail, password, setPassword, role, setRole, error, streakPopup, handleLogin };
};

export default useLogin;
