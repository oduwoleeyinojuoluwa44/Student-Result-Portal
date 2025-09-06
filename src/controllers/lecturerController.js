const Joi = require('joi');
const { createOrUpdateResult } = require('../services/resultService');
const { StudentProfile, Course, Session } = require('../models');

const resultSchema = Joi.object({
  studentId: Joi.number().integer().required(),
  courseId: Joi.number().integer().required(),
  sessionId: Joi.number().integer().required(),
  score: Joi.number().min(0).max(100).required(),
  remarks: Joi.string().optional().allow(null, ''),
});

/**
 * Lecturer adds or updates a student's result for a course and session.  If the
 * result already exists it will be updated and marked as unapproved again.
 */
async function submitResult(req, res, next) {
  try {
    const { error, value } = resultSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { studentId, courseId, sessionId, score, remarks } = value;
    // Validate references
    const profile = await StudentProfile.findByPk(studentId);
    if (!profile) return res.status(404).json({ message: 'Student profile not found' });
    const course = await Course.findByPk(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    const session = await Session.findByPk(sessionId);
    if (!session) return res.status(404).json({ message: 'Session not found' });
    // Optionally: ensure lecturer belongs to same department as course
    // Save result
    const result = await createOrUpdateResult({ studentId, courseId, sessionId, score, remarks, addedBy: req.user.id });
    return res.status(201).json({ result });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  submitResult,
};