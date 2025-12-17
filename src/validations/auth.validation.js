exports.registerValidation = (data) => {
  const { name, mobileNo } = data;

  if (!name || !mobileNo) {
    return 'Name and mobile number are required';
  }

  if (mobileNo.length < 10) {
    return 'Invalid mobile number';
  }

  return null;
};
