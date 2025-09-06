const { getApprovedResultsForStudent } = require('./resultService');
const { computeGPA, computeCGPA } = require('./gpaCalculator');

/**
 * Build a transcript for a student, grouped by session and semester.  Each
 * entry in the returned list contains the session, the semester, an array
 * of results for that period, and the GPA.  The overall CGPA is also
 * computed across all sessions.
 *
 * @param {number} studentId - ID of the StudentProfile
 * @returns {Promise<{ transcript: Array<Object>, cgpa: number }>} The transcript and CGPA
 */
async function generateTranscript(studentId) {
  const results = await getApprovedResultsForStudent(studentId);
  // Organize results by session/semester
  const grouped = {};
  for (const result of results) {
    const key = `${result.Session.session}-${result.Session.semester}`;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(result);
  }
  const transcript = [];
  let allPoints = [];
  for (const key of Object.keys(grouped)) {
    const sessionResults = grouped[key];
    // Compute GPA for this group
    const gpaInput = sessionResults.map((r) => ({ gradePoint: parseFloat(r.grade_point), courseUnit: r.Course.unit }));
    const gpa = computeGPA(gpaInput);
    transcript.push({
      session: sessionResults[0].Session.session,
      semester: sessionResults[0].Session.semester,
      results: sessionResults,
      gpa,
    });
    allPoints.push(...gpaInput);
  }
  const cgpa = computeCGPA(allPoints);
  return { transcript, cgpa };
}

module.exports = {
  generateTranscript,
};