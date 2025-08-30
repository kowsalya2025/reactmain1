import React from "react";
import StudentCard from "./StudentCard.jsx";
import kowsalyaPhoto from "./assets/kowsalya.jpg";
import kowsalyaPhoto1 from "./assets/kowsi1.jpg";



function StudentList() {
  const students = [
    {
      name: "Kowsalya",
      age: 21,
      course: "Computer Science",
      isGraduated: false,
      skills: ["React", "Python", "SQL"],
      photo : kowsalyaPhoto 
    },
    {
      name: "Rahavi",
      age: 22,
      course: "Information Technology",
      isGraduated: true,
      skills: ["Java", "Spring Boot", "MySQL"],
      photo : kowsalyaPhoto1 
    },
    {
      name: "Anita",
      age: 20,
      course: "Electronics",
      isGraduated: false,
      skills: ["C", "C++", "Matlab"],
      photo : kowsalyaPhoto1 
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

