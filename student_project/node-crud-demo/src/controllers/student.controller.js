const Student = require("../models/student.model");
const cloudinary = require("../config/cloudinary");

const uploadToCloudinary = async (file) => {
  const base64 = file.buffer.toString("base64");
  const dataURI = `data:${file.mimetype};base64,${base64}`;
  const result = await cloudinary.uploader.upload(dataURI, {
    folder: "students",
  });
  return {
    url: result.secure_url,
    public_id: result.public_id,
  };
};

const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();
    res.json({ success: true, data: students });
  } catch (err) {
    next(err);
  }
};

const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
};

const createStudent = async (req, res, next) => {
  try {
    let image_data = null;

    if (req.file) {
      image_data = await uploadToCloudinary(req.file);
    }

    const student = await Student.create({
      ...req.body,
      ...(image_data && { image: image_data }),
    });

    res.status(201).json({ success: true, data: student });
  } catch (err) {
    err.statusCode = 400;
    next(err);
  }
};

const updateStudent = async (req, res, next) => {
  try {
    const existingStudent = await Student.findById(req.params.id);
    if (!existingStudent) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    const updateData = { ...req.body };

    if (req.file) {
      if (existingStudent.image?.public_id) {
        await cloudinary.uploader.destroy(existingStudent.image.public_id);
      }
      updateData.image = await uploadToCloudinary(req.file);
    }

    const student = await Student.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, data: student });
  } catch (err) {
    err.statusCode = 400;
    next(err);
  }
};

const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }

    if (student.image?.public_id) {
      await cloudinary.uploader.destroy(student.image.public_id);
    }

    res.json({ success: true, message: "Student deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};