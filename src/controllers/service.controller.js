const serviceService = require('../services/service.service');
const { createServiceValidation } = require('../validations/service.validation');

exports.createService = async (req, res, next) => {
  try {
    const error = createServiceValidation(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const service = await serviceService.createService(req.body);

    res.status(201).json({
      message: 'Service added successfully',
      data: service
    });
  } catch (err) {
    next(err);
  }
};

exports.getServices = async (req, res, next) => {
  try {
    const services = await serviceService.getAllServices();

    res.status(200).json({
      data: services
    });
  } catch (err) {
    next(err);
  }
};
