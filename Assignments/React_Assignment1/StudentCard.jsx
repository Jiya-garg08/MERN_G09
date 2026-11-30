
function StudentCard({ name, age, course }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>
        Age: {age} | Course: {course}
      </p>
    </div>
  );
}

export default StudentCard;
