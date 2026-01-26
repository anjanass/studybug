import { useState, useEffect } from "react";
import "../styles/Notes.css";

const Notes = () => {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("studybug_notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("studybug_notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (note.trim() === "") return;
    setNotes([...notes, note]);
    setNote("");
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="notes-page">
      <h1>📝 My Notes</h1>

      <div className="note-input">
        <textarea
          placeholder="Write your note here..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button onClick={addNote}>Add Note</button>
      </div>

      <div className="notes-list">
        {notes.map((n, i) => (
          <div className="note-card" key={i}>
            <p>{n}</p>
            <button onClick={() => deleteNote(i)}>🗑️</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
