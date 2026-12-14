const fs = require("node:fs");
const path = require("node:path");

const inputPath = path.join(__dirname, "students.json");
const outputPath = path.join(__dirname, "grades.json");

function gradeFor(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

function calculateGrades(input) {
  const students = Array.isArray(input) ? input : input && input.students;
  if (!Array.isArray(students)) {
    throw new TypeError("students.json must contain a students array.");
  }

  return students.map((student, index) => {
    if (!student || typeof student.name !== "string") {
      throw new TypeError("Student at index " + index + " must have a name.");
    }

    let average;
    if (Array.isArray(student.scores) && student.scores.length > 0) {
      const scores = student.scores.map(Number);
      if (scores.some(score => !Number.isFinite(score) || score < 0 || score > 100)) {
        throw new RangeError("Every score for " + student.name + " must be between 0 and 100.");
      }
      average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    } else {
      const scores = [student.assignment, student.midterm, student.final].map(Number);
      if (scores.some(score => !Number.isFinite(score) || score < 0 || score > 100)) {
        throw new RangeError("Assignment, midterm and final scores for " + student.name + " must be between 0 and 100.");
      }
      average = scores[0] * 0.3 + scores[1] * 0.3 + scores[2] * 0.4;
    }

    return {
      id: student.id || "",
      name: student.name,
      average: Number(average.toFixed(2)),
      grade: gradeFor(average)
    };
  });
}

try {
  const input = JSON.parse(fs.readFileSync(inputPath, "utf8"));
  const results = calculateGrades(input);
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2) + "\n");
  console.table(results);
  console.log("Saved " + results.length + " student results to grades.json.");
} catch (error) {
  console.error("Grade calculation failed:", error.message);
  process.exitCode = 1;
}

module.exports = { calculateGrades, gradeFor };
