const Joi = require('joi');
const { User, StudentProfile } = require('../models');
const { hashPassword, comparePassword } = require('../utils/hashUtils');
const { signToken } = require('../utils/jwtUtils');

// Validation schemas
const registerSchema = Joi.object({
  full_name: Joi.string().min(3).max(255).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('student', 'lecturer', 'admin').required(),
  department_id: Joi.number().integer().allow(null),
  matric_number: Joi.string().when('role', {
    is: 'student',
    then: Joi.string().required(),
    otherwise: Joi.string().optional().allow(null),
  }),
  level: Joi.number().integer().when('role', {
    is: 'student',
    then: Joi.number().required(),
    otherwise: Joi.optional().allow(null),
  }),
  entry_year: Joi.number().integer().when('role', {
    is: 'student',
    then: Joi.number().required(),
    otherwise: Joi.optional().allow(null),
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

/**
 * Register a new user.  Students must provide additional profile fields.
 */
async function register(req, res, next) {
  try {
    // Validate input
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { full_name, email, password, role, department_id, matric_number, level, entry_year } = value;
    // Check if user already exists
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'User with this email already exists' });
    }
    const password_hash = await hashPassword(password);
    const user = await User.create({ full_name, email, password_hash, role, department_id });
    // If student, create profile
    if (role === 'student') {
      await StudentProfile.create({ user_id: user.id, matric_number, level, entry_year });
    }
    const token = signToken({ id: user.id, role: user.role });
    return res.status(201).json({ token });
  } catch (err) {
    next(err);
  }
}

/**
 * Authenticate an existing user and return a JWT.
 */
async function login(req, res, next) {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { email, password } = value;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });
    const match = await comparePassword(password, user.password_hash);
    if (!match) return res.status(401).json({ message: 'Invalid email or password' });
    const token = signToken({ id: user.id, role: user.role });
    return res.json({ token });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
};