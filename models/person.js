// This is the Base class (Parent)
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Method to display person information
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

module.exports = Person;