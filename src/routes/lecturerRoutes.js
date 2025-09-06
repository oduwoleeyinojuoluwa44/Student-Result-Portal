/**
 * @swagger
 * tags:
 *   name: Lecturers
 *   description: Lecturer endpoints for managing student results
 */
const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const lecturerController = require('../controllers/lecturerController');

// Lecturers add or update a student's result
/**
 * @swagger
 * /api/lecturers/results:
 *   post:
 *     summary: Add or update a student result
 *     tags: [Lecturers]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - studentId
 *               - courseId
 *               - sessionId
 *               - score
 *             properties:
 *               studentId:
 *                 type: integer
 *               courseId:
 *                 type: integer
 *               sessionId:
 *                 type: integer
 *               score:
 *                 type: integer
 *               remarks:
 *                 type: string
 *     responses:
 *       201:
 *         description: Result created or updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post('/lecturers/results', authenticate, authorize(['lecturer']), lecturerController.submitResult);

module.exports = router;