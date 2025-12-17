const prisma = require('../config/prisma');

exports.registerUser = async ({ name, mobileNo, email }) => {
  // Check existing mobile number
  const existingUser = await prisma.user.findUnique({
    where: { mobileNo }
  });

  if (existingUser) {
    throw new Error('Mobile number already registered');
  }

  const user = await prisma.user.create({
    data: {
      name,
      mobileNo,
      email: email || null
    }
  });

  return user;
};
