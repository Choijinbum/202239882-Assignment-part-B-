const express = require('express');
const router = express.Router();
// Import the controller that handles the logic
const studentController = require('../controllers/studentController');

// Define routes for Student Management System

// 1. Get all students
router.get('/', studentController.getAllStudents);

// 2. Add a new student
router.post('/', studentController.createNewStudent);

// 3. Get a specific student by ID
router.get('/:id', studentController.getStudent);

// 4. Delete a student by ID
router.delete('/:id', studentController.deleteStudent);

module.exports = router;