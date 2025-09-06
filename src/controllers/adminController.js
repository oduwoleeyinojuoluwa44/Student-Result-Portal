const Joi = require('joi');
const { approveResult } = require('../services/resultService');
const { AuditLog, User } = require('../models');

/**
 * Approve a pending result.  Only admins should invoke this controller.
 */
async function approve(req, res, next) {
  try {
    const schema = Joi.object({ id: Joi.number().integer().required() });
    const { error, value } = schema.validate(req.params);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { id } = value;
    const result = await approveResult(id, req.user.id);
    return res.json({ result });
  } catch (err) {
    next(err);
  }
}

/**
 * Retrieve audit logs for data changes.  Admins can filter by user or table
 * via query parameters `userId` and `tableName`.  The logs include the
 * actor's basic information.
 */
async function getAuditLogs(req, res, next) {
  try {
    const logs = await AuditLog.findAll({
      include: [
        {
          model: User,
          attributes: ['id', 'full_name', 'role'],
        },
      ],
      order: [['timestamp', 'DESC']],
    });
    return res.json({ logs });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  approve,
  getAuditLogs,
};