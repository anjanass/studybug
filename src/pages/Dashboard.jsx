import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

const sectionsData = [
  {
    title: "Focus & Productivity",
    unit: "Section 1 · Unit 1",
    levels: [true, true, false, false, false],
  },
  {
    title: "Deep Work",
    unit: "Section 2 · Unit 1",
    levels: [false, false, false, false, false],
  },
  {
    title: "Peak Performance",
    unit: "Section 3 · Unit 1",
    levels: [false, false, false, false, false],
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [sectionIndex, setSectionIndex] = useState(0);
  const [sections, setSections] = useState(sectionsData);

  const completeLevel = (levelIndex) => {
    const updated = [...sections];
    updated[sectionIndex].levels[levelIndex] = true;
    setSections(updated);

    const allCompleted = updated[sectionIndex].levels.every(Boolean);
    if (allCompleted && sectionIndex < sections.length - 1) {
      setTimeout(() => setSectionIndex(sectionIndex + 1), 500);
    }
  };

  return (
    <div className="dashboard">

      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">🐞 StudyBug</h2>
        <ul>
          <li className="active">Learn</li>
          <li onClick={() => navigate("/notes")}>Notes</li>
          <li onClick={() => navigate("/journal")}>Journal</li>
          <li>Profile</li>
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="content">

        {/* SECTION HEADER */}
        <div className="unit-header purple">
          <h3>{sections[sectionIndex].unit}</h3>
          <h1>{sections[sectionIndex].title}</h1>
        </div>

        {/* LEVELS - WAVY */}
        <div className="learning-path">
          {sections[sectionIndex].levels.map((done, i) => (
            <button
              key={i}
              className={`lesson ${done ? "done" : ""}`}
              disabled={!done && i !== sections[sectionIndex].levels.findIndex(l => !l)}
              onClick={() => completeLevel(i)}
            >
              {done ? "⭐" : i === sections[sectionIndex].levels.findIndex(l => !l) ? "★" : "🔒"}
            </button>
          ))}
        </div>

        {/* SECTION NAVIGATION */}
        <div className="section-nav">
          <button
            disabled={sectionIndex === 0}
            onClick={() => setSectionIndex(sectionIndex - 1)}
          >
            ⬅ Previous
          </button>

          <button
            disabled={sectionIndex === sections.length - 1}
            onClick={() => setSectionIndex(sectionIndex + 1)}
          >
            Next ➡
          </button>
        </div>

      </main>

      {/* RIGHT PANEL */}
      <aside className="right-panel">

        {/* STATS - HORIZONTAL */}
        <div className="stats-container">
          <div className="stat-box">🔥 3 Day Streak</div>
          <div className="stat-box">⚡ 310 XP</div>
        </div>

        <div className="card">
          <h3>📝 Notes</h3>
          <p>Quickly jot down study notes</p>
          <button onClick={() => navigate("/notes")}>Open Notes</button>
        </div>

        <div className="card">
          <h3>📔 Daily Journal</h3>
          <p>Track your learning journey</p>
          <button onClick={() => navigate("/journal")}>Write Journal</button>
        </div>

        <div className="card">
          <h3>🎧 Study Room</h3>
          <p>Enter your virtual study space</p>
          <button onClick={() => navigate("/studyroom")}>Enter Room</button>
        </div>

      </aside>
    </div>
  );
};

export default Dashboard;
