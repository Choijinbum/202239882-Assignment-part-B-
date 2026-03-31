const fs = require('fs');
const path = require('path');
const Student = require('../models/student');

// Path to the data file
const dataPath = path.join(__dirname, '..', 'data', 'studentData.json');

// Helper function to read data from JSON file
const getAllData = () => {
    const jsonData = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(jsonData);
};

// Helper function to save data to JSON file
const saveData = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// 1. Retrieve all students
const getAllStudents = (req, res) => {
    const students = getAllData();
    res.json(students);
};

// 2. Add a new student
const createNewStudent = (req, res) => {
    const students = getAllData();
    const { name, age, studentId, major } = req.body;

    if (!name || !age || !studentId || !major) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // Create a new Student instance (Demonstrating Inheritance)
    const newStudent = new Student(name, age, studentId, major);
    
    students.push(newStudent);
    saveData(students);

    res.status(201).json(newStudent);
};

// 3. Retrieve one student by ID
const getStudent = (req, res) => {
    const students = getAllData();
    const student = students.find(s => s.studentId === req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
};

// 4. Delete a student
const deleteStudent = (req, res) => {
    const students = getAllData();
    const filteredStudents = students.filter(s => s.studentId !== req.params.id);

    if (students.length === filteredStudents.length) {
        return res.status(404).json({ message: "Student not found" });
    }

    saveData(filteredStudents);
    res.json({ message: `Student ${req.params.id} deleted successfully` });
};

module.exports = {
    getAllStudents,
    createNewStudent,
    getStudent,
    deleteStudent
};