/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Administrative endpoints
 */
const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const adminController = require('../controllers/adminController');

/**
 * @swagger
 * /api/results/{id}/approve:
 *   put:
 *     summary: Approve a pending result
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Result ID
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Result approved
 *       404:
 *         description: Result not found
 */
router.put('/results/:id/approve', authenticate, authorize(['admin']), adminController.approve);

/**
 * @swagger
 * /api/audit-logs:
 *   get:
 *     summary: Retrieve audit logs
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of audit logs
 */
router.get('/audit-logs', authenticate, authorize(['admin']), adminController.getAuditLogs);

module.exports = router;