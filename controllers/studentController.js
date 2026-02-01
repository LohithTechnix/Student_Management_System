const mongoose = require("mongoose");
const Student = require("../models/Student");

// CREATE
exports.createStudent = async (req, res) => {
  try {
    const { name, department } = req.body;

    // Validation
    if (!name || !department) {
      return res.status(400).json({
        error: "Name and department are required"
      });
    }

    if (name.length < 2) {
      return res.status(400).json({
        error: "Name must be at least 2 characters long"
      });
    }

    const student = new Student({ name, department });
    await student.save();

    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({
      error: "Failed to create student",
      details: err.message
    });
  }
};

// READ
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();

    if (students.length === 0) {
      return res.status(200).json({
        message: "No students found",
        data: []
      });
    }

    res.json(students);
  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch students"
    });
  }
};

// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, department } = req.body;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: "Invalid student ID format"
      });
    }

    if (!name && !department) {
      return res.status(400).json({
        error: "At least one field is required to update"
      });
    }

    const student = await Student.findByIdAndUpdate(
      id,
      { name, department },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({
        error: "Student not found"
      });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({
      error: "Failed to update student"
    });
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: "Invalid student ID format"
      });
    }

    const student = await Student.findByIdAndDelete(id);

    if (!student) {
      return res.status(404).json({
        error: "Student not found"
      });
    }

    res.json({
      message: "Student deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      error: "Failed to delete student"
    });
  }
};

exports.createStudent = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body); // 👈 ADD THIS

    const { name, department } = req.body;

    if (!name || !department) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const student = new Student({ name, department });
    await student.save();

    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
