import React from "react";
import "./Topbar.css";

function Topbar() {
    return (
        <div className="topbar">
            <h3>Welcome, Admin</h3>
            <div className="profile">
                <img src="https://via.placeholder.com/40" alt="profile" />
            </div>
        </div>
    );
}

export default Topbar;
