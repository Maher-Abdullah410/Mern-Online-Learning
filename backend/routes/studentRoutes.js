const express = require("express");
const router = express.Router();
const {
  createStudent,
  getStudents,
  enrollCourse
} = require("../controllers/studentController");

router.post("/", createStudent);
router.get("/", getStudents);
router.post("/enroll", enrollCourse);

module.exports = router;