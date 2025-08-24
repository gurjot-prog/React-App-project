import React from "react";

// ✅ Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

// ✅ Student subclass
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getInfo() {
    return `${super.getInfo()}, Course: ${this.course}`;
  }
}

// ✅ Teacher subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getInfo() {
    return `${super.getInfo()}, Subject: ${this.subject}`;
  }
}

// ✅ React Component to display instances
function App() {
  const student = new Student("Ashok Kumar", 20, "Computer Science");
  const teacher = new Teacher("Dr. Sharma", 45, "Database Systems");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Person Class Hierarchy Demo</h2>
      <div
        style={{
          border: "1px solid black",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        <h3>Student Info</h3>
        <p>{student.getInfo()}</p>
      </div>

      <div
        style={{
          border: "1px solid black",
          padding: "10px",
        }}
      >
        <h3>Teacher Info</h3>
        <p>{teacher.getInfo()}</p>
      </div>
    </div>
  );
}

export default App;
