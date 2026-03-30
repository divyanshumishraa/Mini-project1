import React from "react";
import StudentCard from "./Studentcard";
import "./Dashboard.css";

const students = [
    { name: "Aarav Sharma", roll: "101", course: "Computer Science" },
    { name: "Priya Singh", roll: "102", course: "Mathematics" },
    { name: "Rahul Verma", roll: "103", course: "Physics" },
];

function Dashboard() {
    return (
        <div className="dashboard">
            <h2>Student List</h2>
            <div className="card-container">
                {students.map((s, i) => (
                    <StudentCard key={i} {...s} />
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
