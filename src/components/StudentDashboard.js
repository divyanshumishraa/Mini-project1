import React from "react";
import "./StudentDashboard.css";

function StudentDashboard() {
  return (
    <div className="student-dashboard">
      {/* Hero Banner */}
      <section className="hero">
        <h1>Welcome to StudentMS</h1>
        <p>Empowering students with knowledge, updates, and opportunities.</p>
      </section>

      {/* Info Cards */}
      <section className="info-section">
        <div className="info-card">
          <h2>🏫 School</h2>
          <p>Daily notices, timetable, and exam schedules at your fingertips.</p>
        </div>
        <div className="info-card">
          <h2>🎓 College</h2>
          <p>Stay updated with seminars, workshops, and professor announcements.</p>
        </div>
        <div className="info-card">
          <h2>📚 Courses</h2>
          <p>Track enrolled courses, assignments, and upcoming deadlines easily.</p>
        </div>
      </section>

      {/* Analytics Section */}
      <section className="analytics">
        <h2>📊 Your Progress</h2>
        <div className="analytics-cards">
          <div className="analytics-card">
            <h3>Attendance</h3>
            <p>92% this semester</p>
          </div>
          <div className="analytics-card">
            <h3>Assignments</h3>
            <p>8/10 completed</p>
          </div>
          <div className="analytics-card">
            <h3>Grades</h3>
            <p>Average: A-</p>
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="announcement-section">
        <h2>📢 Announcements</h2>
        <ul>
          <li>Mid-term exams start from 10th April.</li>
          <li>New course "Cloud Computing" added to curriculum.</li>
          <li>Annual Fest scheduled for 25th April.</li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 StudentMS | Designed with ERP-style polish</p>
      </footer>
    </div>
  );
}

export default StudentDashboard;
