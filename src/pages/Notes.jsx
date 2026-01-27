import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Notes.css";

const Notes = () => {
  const navigate = useNavigate();
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Helper function to get random color
  const getRandomColor = () => {
    const colors = [
      "rgba(124, 58, 237, 0.1)",
      "rgba(168, 85, 247, 0.1)",
      "rgba(192, 132, 252, 0.1)",
      "rgba(233, 213, 255, 0.1)",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Load notes from localStorage
  useEffect(() => {
    try {
      const savedNotes = JSON.parse(localStorage.getItem("studybug_notes")) || [];
      // Convert old format (strings) to new format (objects)
      const formattedNotes = savedNotes.map((note, index) => {
        if (typeof note === 'string') {
          return {
            id: Date.now() + index,
            content: note,
            timestamp: new Date().toLocaleString(),
            color: getRandomColor()
          };
        }
        return note;
      });
      setNotes(formattedNotes);
    } catch (error) {
      console.error("Error loading notes:", error);
      setNotes([]);
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("studybug_notes", JSON.stringify(notes));
    } catch (error) {
      console.error("Error saving notes:", error);
    }
  }, [notes]);

  const addNote = () => {
    if (note.trim() === "") return;
    const newNote = {
      id: Date.now(),
      content: note,
      timestamp: new Date().toLocaleString(),
      color: getRandomColor()
    };
    setNotes([newNote, ...notes]);
    setNote("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const filteredNotes = notes.filter(n =>
    n.content && n.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="notes-page">
      <div className="notes-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
        <h1>📝 My Notes</h1>
        <p className="subtitle">Capture your brilliant ideas</p>
      </div>

      <div className="notes-container">
        <div className="note-input-section">
          <div className="input-wrapper">
            <textarea
              placeholder="Write your note here... ✨"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                  addNote();
                }
              }}
            />
            <div className="input-footer">
              <span className="hint">Ctrl + Enter to add</span>
              <button className="add-btn" onClick={addNote}>
                <span>+</span> Add Note
              </button>
            </div>
          </div>

          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="notes-grid">
          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <p>{searchTerm ? "No notes found" : "No notes yet. Start writing!"}</p>
            </div>
          ) : (
            filteredNotes.map((n) => (
              <div
                className="note-card"
                key={n.id}
                style={{ backgroundColor: n.color }}
              >
                <div className="note-content">
                  <p>{n.content}</p>
                </div>
                <div className="note-footer">
                  <span className="timestamp">{n.timestamp}</span>
                  <button className="delete-btn" onClick={() => deleteNote(n.id)}>
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notes;
