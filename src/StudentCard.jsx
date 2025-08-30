import React from "react";
import "./StudentCard.css";

function StudentCard({ name, age, course, isGraduated, skills, photo }) {
  return (
    <div className="student-card">
      <img src={photo} alt={name} className="student-photo" />

      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Course: {course}</p>
      <p>
        Status:{" "}
        {isGraduated ? (
          <span className="graduated">🎓 Graduated</span>
        ) : (
          <span className="studying">❌ Still Studying</span>
        )}
      </p>
      <h4>Skills:</h4>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentCard;
