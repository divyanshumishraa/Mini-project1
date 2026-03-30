import React from "react";
import "./Sidebar.css";

function Sidebar() {
    return (
        <div className="sidebar">
            <h2 className="logo">StudentMS</h2>
            <ul>
                <li>Dashboard</li>
                <li>Students</li>
                <li>Professors</li>
                <li>Courses</li>
                <li>Settings</li>
            </ul>
        </div>
    );
}

export default Sidebar;
