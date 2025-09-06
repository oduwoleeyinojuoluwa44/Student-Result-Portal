const { computeGPA, computeCGPA } = require('../src/services/gpaCalculator');

describe('GPA and CGPA calculations', () => {
  test('computeGPA returns correct weighted average', () => {
    const results = [
      { gradePoint: 5, courseUnit: 3 },
      { gradePoint: 4, courseUnit: 2 },
    ];
    const gpa = computeGPA(results);
    expect(gpa).toBeCloseTo(4.6, 2);
  });

  test('computeGPA returns 0 for empty result list', () => {
    const gpa = computeGPA([]);
    expect(gpa).toBe(0);
  });

  test('computeCGPA behaves like computeGPA for combined results', () => {
    const results = [
      { gradePoint: 5, courseUnit: 3 },
      { gradePoint: 4, courseUnit: 2 },
      { gradePoint: 3, courseUnit: 3 },
    ];
    const cgpa = computeCGPA(results);
    const expected = ((5 * 3) + (4 * 2) + (3 * 3)) / (3 + 2 + 3);
    expect(cgpa).toBeCloseTo(expected, 2);
  });
});