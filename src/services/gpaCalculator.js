/**
 * This module provides helper functions to determine letter grades and grade
 * points based on scores as well as calculating GPA and CGPA for a set of
 * course results.  It does not depend on any ORM and can be safely unit
 * tested without a database.
 */

/**
 * Determine the letter grade and grade point for a given score.  Adjust
 * the ranges and grade points if your institution uses a different scale.
 * @param {number} score - Raw numeric score (0–100)
 * @returns {{ grade: string, gradePoint: number }}
 */
function determineGrade(score) {
  if (score >= 70) return { grade: 'A', gradePoint: 5 };
  if (score >= 60) return { grade: 'B', gradePoint: 4 };
  if (score >= 50) return { grade: 'C', gradePoint: 3 };
  if (score >= 45) return { grade: 'D', gradePoint: 2 };
  if (score >= 40) return { grade: 'E', gradePoint: 1 };
  return { grade: 'F', gradePoint: 0 };
}

/**
 * Compute the Grade Point Average (GPA) for a single collection of results
 * belonging to one session/semester.  GPA is calculated as:
 *   Σ(gradePoint × unit) / Σ(unit)
 * Returns a number rounded to two decimal places.  If no results
 * are supplied, returns 0.
 * @param {Array<{ gradePoint: number, courseUnit: number }>} results
 * @returns {number}
 */
function computeGPA(results) {
  if (!results || results.length === 0) return 0;
  let totalUnits = 0;
  let totalPoints = 0;
  for (const item of results) {
    totalUnits += item.courseUnit;
    totalPoints += item.gradePoint * item.courseUnit;
  }
  return Number((totalPoints / totalUnits).toFixed(2));
}

/**
 * Compute the Cumulative Grade Point Average (CGPA) across multiple sessions.
 * This is essentially the GPA of all courses taken so far.  It takes the
 * union of all result entries and computes Σ(gradePoint × unit) / Σ(unit).
 * @param {Array<{ gradePoint: number, courseUnit: number }>} results
 * @returns {number}
 */
function computeCGPA(results) {
  return computeGPA(results);
}

module.exports = {
  determineGrade,
  computeGPA,
  computeCGPA,
};