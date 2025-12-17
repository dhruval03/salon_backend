const authService = require('../services/auth.service');
const { registerValidation } = require('../validations/auth.validation');

exports.register = async (req, res, next) => {
  try {
    const error = registerValidation(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const user = await authService.registerUser(req.body);

    res.status(201).json({
      message: 'User registered successfully',
      data: user
    });
  } catch (err) {
    next(err);
  }
};
