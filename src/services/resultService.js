const { Result, Course, Session, StudentProfile, AuditLog } = require('../models');
const { determineGrade } = require('./gpaCalculator');

/**
 * Create or update a result entry for a student.  If a result for the given
 * student and course and session already exists, it will be updated; otherwise
 * a new record will be created.  The function computes the appropriate
 * letter grade and grade point based on the score before persisting.  The
 * entry is marked as unapproved until an admin approves it.
 * @param {Object} params - Data for the result
 * @param {number} params.studentId - ID of the StudentProfile
 * @param {number} params.courseId - ID of the Course
 * @param {number} params.sessionId - ID of the Session
 * @param {number} params.score - Numeric score (0–100)
 * @param {string} [params.remarks] - Optional remarks
 * @param {number} params.addedBy - ID of the lecturer creating the result
 * @returns {Promise<Result>} - Created or updated result instance
 */
async function createOrUpdateResult({ studentId, courseId, sessionId, score, remarks, addedBy }) {
  const { grade, gradePoint } = determineGrade(score);
  // Check if result already exists for this student/course/session
  let result = await Result.findOne({
    where: { student_id: studentId, course_id: courseId, session_id: sessionId },
  });
  if (result) {
    // Update existing result (unapproved again)
    result.score = score;
    result.grade = grade;
    result.grade_point = gradePoint;
    result.remarks = remarks;
    result.is_approved = false;
    result.approved_by = null;
    result.added_by = addedBy;
    result.updated_at = new Date();
    await result.save();
    await AuditLog.create({
      user_id: addedBy,
      action: 'update',
      table_name: 'results',
      record_id: result.id,
    });
    return result;
  }
  // Create new result
  result = await Result.create({
    student_id: studentId,
    course_id: courseId,
    session_id: sessionId,
    score,
    grade,
    grade_point: gradePoint,
    remarks,
    is_approved: false,
    added_by: addedBy,
  });
  await AuditLog.create({
    user_id: addedBy,
    action: 'create',
    table_name: 'results',
    record_id: result.id,
  });
  return result;
}

/**
 * Approve a result entry.  Only an admin should call this.  The result
 * identified by `resultId` is marked as approved and the approving admin is
 * recorded.  An audit log is generated automatically.
 * @param {number} resultId - ID of the result to approve
 * @param {number} adminId - ID of the admin performing the approval
 * @returns {Promise<Result>} - The updated result instance
 */
async function approveResult(resultId, adminId) {
  const result = await Result.findByPk(resultId);
  if (!result) throw new Error('Result not found');
  result.is_approved = true;
  result.approved_by = adminId;
  result.updated_at = new Date();
  await result.save();
  await AuditLog.create({
    user_id: adminId,
    action: 'approve',
    table_name: 'results',
    record_id: result.id,
  });
  return result;
}

/**
 * Retrieve all approved results for a given student.  Results include course
 * and session metadata.
 * @param {number} studentId - ID of the StudentProfile
 * @returns {Promise<Array<Result>>}
 */
async function getApprovedResultsForStudent(studentId) {
  return Result.findAll({
    where: { student_id: studentId, is_approved: true },
    include: [
      { model: Course },
      { model: Session },
    ],
    order: [ ['session_id', 'ASC'] ],
  });
}

module.exports = {
  createOrUpdateResult,
  approveResult,
  getApprovedResultsForStudent,
};