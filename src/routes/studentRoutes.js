/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student result and transcript endpoints
 */
const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middlewares/authMiddleware');
const studentController = require('../controllers/studentController');

// Students, lecturers and admins can view student results
/**
 * @swagger
 * /api/students/{id}/results:
 *   get:
 *     summary: Retrieve all approved results for a student
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the student profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of results
 *       401:
 *         description: Unauthorized
 */
router.get('/students/:id/results', authenticate, authorize(['student', 'lecturer', 'admin']), studentController.getResults);

// Transcript retrieval
/**
 * @swagger
 * /api/transcripts/{student_id}:
 *   get:
 *     summary: Retrieve a student transcript and CGPA
 *     tags: [Students]
 *     parameters:
 *       - in: path
 *         name: student_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the student profile
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Transcript data
 *       401:
 *         description: Unauthorized
 */
router.get('/transcripts/:student_id', authenticate, authorize(['student', 'lecturer', 'admin']), studentController.getTranscript);

module.exports = router;