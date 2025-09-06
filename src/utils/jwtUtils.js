const jwt = require('jsonwebtoken');

/**
 * Sign a new JSON Web Token from a payload.  The secret and expiration
 * values are read from environment variables.  Do not include sensitive
 * information (e.g. password hashes) in the payload.
 * @param {Object} payload - Data to encode in the JWT
 * @returns {string} - Signed JWT string
 */
function signToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

/**
 * Verify and decode a JWT.  Throws an error if invalid or expired.
 * @param {string} token - JWT to verify
 * @returns {Object} - Decoded token payload
 */
function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}

module.exports = {
  signToken,
  verifyToken,
};