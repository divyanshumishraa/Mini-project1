import React from "react";
import "./Studentcard.css";

function StudentCard({ name, roll, course }) {
    return (
        <div className="student-card">
            <h3>{name}</h3>
            <p>Roll: {roll}</p>
            <p>Course: {course}</p>
        </div>
    );
}

export default StudentCard;
