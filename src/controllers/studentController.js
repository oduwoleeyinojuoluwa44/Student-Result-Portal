const Joi = require('joi');
const { StudentProfile, Course, Session } = require('../models');
const { getApprovedResultsForStudent } = require('../services/resultService');
const { generateTranscript } = require('../services/transcriptService');

// Validation for studentId parameter
const idParamSchema = Joi.object({ id: Joi.number().integer().required() });

/**
 * Get all approved results for a student.  Only students can access their
 * own results; however, admins or lecturers could view results for any
 * student if given the proper role (checked in routes).
 */
async function getResults(req, res, next) {
  try {
    const { error, value } = idParamSchema.validate(req.params);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { id } = value;
    // Ensure student profile exists
    const profile = await StudentProfile.findByPk(id);
    if (!profile) return res.status(404).json({ message: 'Student profile not found' });
    // Check: student role trying to access others' result? If student, restrict
    if (req.user.role === 'student' && req.user.id !== profile.user_id) {
      return res.status(403).json({ message: 'Forbidden: cannot access other student results' });
    }
    const results = await getApprovedResultsForStudent(id);
    return res.json({ results });
  } catch (err) {
    next(err);
  }
}

/**
 * Build and return a transcript for a student, including GPAs and CGPA.
 */
async function getTranscript(req, res, next) {
  try {
    const schema = Joi.object({ student_id: Joi.number().integer().required() });
    const { error, value } = schema.validate(req.params);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { student_id } = value;
    const profile = await StudentProfile.findByPk(student_id);
    if (!profile) return res.status(404).json({ message: 'Student profile not found' });
    // Students can only view their own transcript
    if (req.user.role === 'student' && req.user.id !== profile.user_id) {
      return res.status(403).json({ message: 'Forbidden: cannot access other student transcript' });
    }
    const { transcript, cgpa } = await generateTranscript(student_id);
    return res.json({ transcript, cgpa });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getResults,
  getTranscript,
};