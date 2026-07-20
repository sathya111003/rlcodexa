import { useState, useContext } from 'react';
import { DataContext } from '../context';
import { useNotification } from '../context/NotificationContext';

const useLogin = ({ setCurrentPage }) => {
  const { loginStudent, forgotPassword } = useContext(DataContext);
  const { showToast } = useNotification();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [streakPopup, setStreakPopup] = useState(false);

  // Show/Hide password toggle
  const [showPassword, setShowPassword] = useState(false);

  // Forgot password modal and form states
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotRole, setForgotRole] = useState('student');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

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

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail || !forgotNewPassword) {
      showToast('Please fill in all reset password fields.', 'error');
      return;
    }
    setForgotLoading(true);
    try {
      const res = await forgotPassword(forgotEmail.trim(), forgotRole, forgotNewPassword);
      if (res.success) {
        showToast(res.message || 'Password reset successful!', 'success');
        setShowForgotModal(false);
        setEmail(forgotEmail);
        setForgotEmail('');
        setForgotNewPassword('');
      } else {
        showToast(res.message || 'Password reset failed.', 'error');
      }
    } catch {
      showToast('Error resetting password.', 'error');
    } finally {
      setForgotLoading(false);
    }
  };

  return {
    email, setEmail, password, setPassword, role, setRole, error, streakPopup, handleLogin,
    showPassword, setShowPassword,
    showForgotModal, setShowForgotModal,
    forgotEmail, setForgotEmail,
    forgotRole, setForgotRole,
    forgotNewPassword, setForgotNewPassword,
    forgotLoading, handleForgotPassword
  };
};

export default useLogin;
