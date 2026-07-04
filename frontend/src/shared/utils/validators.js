export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

export const isValidRollNo = (rollNo) => {
  return rollNo && rollNo.trim().length > 0;
};

export const isValidName = (name) => {
  return name && name.trim().length >= 2;
};

export const validateLoginForm = (email, password) => {
  const errors = {};
  if (!email) errors.email = 'Email is required';
  else if (!isValidEmail(email)) errors.email = 'Invalid email format';
  if (!password) errors.password = 'Password is required';
  return errors;
};

export const validateRegistrationForm = (data) => {
  const errors = {};
  if (!data.name || !isValidName(data.name)) errors.name = 'Name is required (min 2 chars)';
  if (!data.email || !isValidEmail(data.email)) errors.email = 'Valid email is required';
  if (!data.password || !isValidPassword(data.password)) errors.password = 'Password must be at least 6 characters';
  if (!data.rollNo || !isValidRollNo(data.rollNo)) errors.rollNo = 'Roll number is required';
  return errors;
};
