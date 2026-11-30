
import React, { useState } from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {

  // Store multiple students
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Rahul",
      age: 22,
      course: "Java"
    },
    {
      id: 2,
      name: "Priya",
      age: 21,
      course: "React"
    }
  ]);

  // State for form inputs
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("Java");

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate inputs
    if (name.trim() === "" || age === "") {
      alert("Please enter all details");
      return;
    }

    if (Number(age) <= 0) {
      alert("Age must be greater than 0");
      return;
    }

    // Create new student
    const newStudent = {
      id: Date.now(),
      name: name,
      age: age,
      course: course
    };

    // Add student to array
    setStudents([...students, newStudent]);

    // Clear form
    setName("");
    setAge("");
    setCourse("Java");
  };

  return (
    <div className="container">

      <h2>Student Management System</h2>

      <p className="subtitle">
        Illustrative working example of the expected functionality.
      </p>

      {/* Student Form */}
      <h3>Add New Student</h3>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          min="1"
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="Java">Java</option>
          <option value="React">React</option>
          <option value="Python">Python</option>
        </select>

        <button type="submit">
          Add Student
        </button>

      </form>

      <hr />

      {/* Display Student List */}
      <h3>Student List ({students.length})</h3>

      <div className="student-list">

        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            age={student.age}
            course={student.course}
          />
        ))}

      </div>

      <p className="footer-text">
        Try adding a student to see how the list updates dynamically.
      </p>

    </div>
  );
}

export default App;
