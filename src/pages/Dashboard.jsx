import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">🐞 StudyBug</h2>
        <ul>
          <li className="active">Learn</li>
          <li>Notes</li>
          <li>Journal</li>
          <li>Profile</li>
        </ul>
      </aside>

      {/* CENTER CONTENT */}
      <main className="content">
        <div className="unit-header">
          <h3>Section 1 · Unit 1</h3>
          <h1>Focus & Productivity</h1>
        </div>

        <div className="learning-path">
          <div className="lesson active">⭐</div>
          <div className="lesson">⭐</div>
          <div className="lesson locked">🔒</div>
        </div>
      </main>

      {/* RIGHT PANEL */}
      <aside className="right-panel">

        {/* NOTES */}
        <div className="card">
          <h3>📝 Notes</h3>
          <p>Quickly jot down study notes</p>
          <button onClick={() => navigate("/notes")}>Open Notes</button>
        </div>

        {/* JOURNAL */}
        <div className="card">
          <h3>📔 Daily Journal</h3>
          <p>Track your learning journey</p>
          <button onClick={() => navigate("/journal")}>Write Journal</button>
        </div>

        {/* STUDY ROOM */}
        <div className="card ">
          <h3>🎧 Study Room</h3>
          <p>Enter your virtual study space</p>
          <button onClick={() => navigate("/studyroom")}>
            Enter Room
          </button>
        </div>

        <div className="card-grid">
          <div className="card">
            <h3>🔥 Study Streak</h3>
            <p>Keep your daily streak alive</p>
            <span className="stat">3 Days</span>
          </div>

          <div className="card">
            <h3>⏱ Focus Time</h3>
            <p>Total focused study time</p>
            <span className="stat">2h 45m</span>
          </div>
        </div>

      </aside>
    </div>
  );
};

export default Dashboard;
