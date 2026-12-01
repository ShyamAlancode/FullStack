const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/student.controller");

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", upload.single("image"), createStudent);
router.put("/:id", upload.single("image"), updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;