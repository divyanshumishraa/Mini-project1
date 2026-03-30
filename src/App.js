import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Login from "./components/Login";
import StudentDashboard from "./components/StudentDashboard";
import ProfessorDashboard from "./components/ProfessorDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login onLogin={(data) => setUser(data)} />;
  }

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        {user.role === "student" ? <StudentDashboard /> : <ProfessorDashboard />}
      </div>
    </div>
  );
}

export default App;
