import { useState, useContext } from 'react';
import { DataContext } from '../context';
import { useNotification } from '../context/NotificationContext';

const useLogin = ({ setCurrentPage }) => {
  const { loginStudent } = useContext(DataContext);
  const { showToast } = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [streakPopup, setStreakPopup] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter both your email and password.');
      showToast('Please enter both your email and password.', 'error');
      return;
    }
    try {
      const res = await loginStudent(email.trim(), password, role);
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
        showToast(res.message || 'Login failed. Please check your credentials.', 'error');
      }
    } catch {
      setError('An unexpected error occurred.');
      showToast('An unexpected error occurred during login.', 'error');
    }
  };

  return { email, setEmail, password, setPassword, role, setRole, error, streakPopup, handleLogin };
};

export default useLogin;
