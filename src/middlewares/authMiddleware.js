const { verifyToken } = require('../utils/jwtUtils');
const { User } = require('../models');

/**
 * Middleware to authenticate requests using JWT.  Expects the token to be
 * provided in the `Authorization` header as `Bearer <token>`.  If valid,
 * attaches the corresponding user object to `req.user`.
 */
async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication token missing' });
    }
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

/**
 * Middleware to restrict access to users with specified roles.  It should be
 * used after the `authenticate` middleware.
 * @param {Array<string>} roles - Allowed roles
 */
function authorize(roles = []) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Forbidden: insufficient permissions' });
    }
    next();
  };
}

module.exports = {
  authenticate,
  authorize,
};