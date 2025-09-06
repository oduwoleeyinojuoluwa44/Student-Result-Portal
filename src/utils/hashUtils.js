const bcrypt = require('bcrypt');

const SALT_ROUNDS = 10;

/**
 * Hash a plaintext password using bcrypt.
 * @param {string} password - The plaintext password
 * @returns {Promise<string>} - Resolves with the hashed password
 */
async function hashPassword(password) {
  return bcrypt.hash(password, SALT_ROUNDS);
}

/**
 * Compare a plaintext password against a bcrypt hash.
 * @param {string} password - The plaintext password
 * @param {string} hash - The bcrypt hash to compare against
 * @returns {Promise<boolean>} - True if the password matches
 */
async function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}

module.exports = {
  hashPassword,
  comparePassword,
};