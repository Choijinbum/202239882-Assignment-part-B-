const Person = require('./person');

// This is the Subclass (Child) inheriting from Person
class Student extends Person {
    constructor(name, age, studentId, major) {
        // 'super' calls the constructor of the parent class (Person)
        super(name, age);
        this.studentId = studentId;
        this.major = major;
    }

    // Overriding or adding a new method to display student information
    getStudentDetails() {
        return `${super.getDetails()}, Student ID: ${this.studentId}, Major: ${this.major}`;
    }
}

module.exports = Student;