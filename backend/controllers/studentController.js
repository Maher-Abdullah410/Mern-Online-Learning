const Student = require("../models/Student");
const Course = require("../models/Course");

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create student", details: err.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("enrolledCourses");
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load students", details: err.message });
  }
};

exports.enrollCourse = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    if (!studentId || !courseId) {
      return res.status(400).json({ error: "studentId and courseId are required" });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    if (student.enrolledCourses.includes(course._id)) {
      return res.status(400).json({ error: "Student already enrolled in this course" });
    }

    student.enrolledCourses.push(course._id);
    await student.save();

    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to enroll course", details: err.message });
  }
};