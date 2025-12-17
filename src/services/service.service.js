const prisma = require('../config/prisma');

exports.createService = async ({ name, price, duration, description }) => {
  const service = await prisma.service.create({
    data: {
      name,
      price,
      duration,
      description: description || null
    }
  });

  return service;
};

exports.getAllServices = async () => {
  return prisma.service.findMany({
    where: { isActive: true },
    orderBy: { createdAt: 'desc' }
  });
};
