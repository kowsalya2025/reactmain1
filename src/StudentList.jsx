import React from "react";
import StudentCard from "./StudentCard.jsx";




function StudentList() {
  const students = [
    {
      name: "Kowsalya",
      age: 21,
      course: "Computer Science",
      isGraduated: false,
      skills: ["React", "Python", "SQL"],
      photo: "/kowsalya.JPG"
    },
    {
      name: "Rahavi",
      age: 22,
      course: "Information Technology",
      isGraduated: true,
      skills: ["Java", "Spring Boot", "MySQL"],
     photo: "/kowsi1.JPG" 
    },
    {
      name: "Anita",
      age: 20,
      course: "Electronics",
      isGraduated: false,
      skills: ["C", "C++", "Matlab"],
      photo: "/kowsi1.JPG" 
    }
  ];

  return (
    <div>
      <h1>🎓 Student Profile Dashboard</h1>
      <div className="student-list">
        {students.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
    </div>
  );
}

export default StudentList;

