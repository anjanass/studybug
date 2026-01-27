import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Journal.css";

const Journal = () => {
  const navigate = useNavigate();
  const today = new Date();
  const dateKey = today.toDateString();

  const [entry, setEntry] = useState("");
  const [journal, setJournal] = useState({});
  const [mood, setMood] = useState("😊");
  const [selectedDate, setSelectedDate] = useState(dateKey);
  const [wordCount, setWordCount] = useState(0);

  const moods = ["😊", "😄", "😔", "😴", "🤔", "😎", "🥳", "😌"];

  // Load journal
  useEffect(() => {
    try {
      const savedJournal =
        JSON.parse(localStorage.getItem("studybug_journal")) || {};
      setJournal(savedJournal);

      if (savedJournal[selectedDate]) {
        // Handle both old and new format
        if (typeof savedJournal[selectedDate] === 'string') {
          setEntry(savedJournal[selectedDate]);
          setMood("😊");
        } else {
          setEntry(savedJournal[selectedDate].content || "");
          setMood(savedJournal[selectedDate].mood || "😊");
        }
      } else {
        setEntry("");
        setMood("😊");
      }
    } catch (error) {
      console.error("Error loading journal:", error);
      setJournal({});
    }
  }, [selectedDate]);

  // Update word count
  useEffect(() => {
    const words = entry.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  }, [entry]);

  // Save journal
  const saveEntry = () => {
    if (!entry.trim()) {
      alert("Please write something before saving!");
      return;
    }

    try {
      const updatedJournal = {
        ...journal,
        [selectedDate]: {
          content: entry,
          mood: mood,
          timestamp: new Date().toLocaleString(),
          wordCount: wordCount
        },
      };
      setJournal(updatedJournal);
      localStorage.setItem("studybug_journal", JSON.stringify(updatedJournal));

      // Show success message
      const btn = document.querySelector('.save-btn');
      if (btn) {
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '✓ Saved!';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = '';
        }, 2000);
      }
    } catch (error) {
      console.error("Error saving journal:", error);
      alert("Error saving journal. Please try again.");
    }
  };

  // Delete journal entry
  const deleteEntry = (dateToDelete) => {
    if (window.confirm(`Delete entry from ${new Date(dateToDelete).toLocaleDateString()}?`)) {
      try {
        const updatedJournal = { ...journal };
        delete updatedJournal[dateToDelete];
        setJournal(updatedJournal);
        localStorage.setItem("studybug_journal", JSON.stringify(updatedJournal));

        // If we deleted the currently selected entry, switch to today
        if (selectedDate === dateToDelete) {
          setSelectedDate(dateKey);
          setEntry("");
          setMood("😊");
        }
      } catch (error) {
        console.error("Error deleting entry:", error);
        alert("Error deleting entry. Please try again.");
      }
    }
  };

  const getEntryDates = () => {
    return Object.keys(journal).sort((a, b) => new Date(b) - new Date(a));
  };

  const getEntryPreview = (date) => {
    const entryData = journal[date];
    if (typeof entryData === 'string') {
      return { content: entryData, mood: "😊", wordCount: entryData.split(/\s+/).length };
    }
    return entryData;
  };

  return (
    <div className="journal-page">
      <div className="journal-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
        <h1>📔 Daily Journal</h1>
        <p className="subtitle">Reflect on your learning journey</p>
      </div>

      <div className="journal-container">
        <div className="journal-main">
          <div className="date-mood-section">
            <div className="date-display">
              <span className="calendar-icon">📅</span>
              <div>
                <h3>{new Date(selectedDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</h3>
                <p className="date-subtitle">
                  {selectedDate === dateKey ? "Today's entry" : "Past entry"}
                </p>
              </div>
            </div>

            <div className="mood-selector">
              <label>How are you feeling?</label>
              <div className="mood-options">
                {moods.map((m) => (
                  <button
                    key={m}
                    className={`mood-btn ${mood === m ? "active" : ""}`}
                    onClick={() => setMood(m)}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="editor-section">
            <textarea
              placeholder="What did you learn today? How do you feel about your progress? ✍️"
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
            />
            <div className="editor-footer">
              <span className="word-count">{wordCount} words</span>
              <button className="save-btn" onClick={saveEntry}>
                <span>💾</span> Save Journal
              </button>
            </div>
          </div>
        </div>

        <div className="journal-sidebar">
          <h3>📅 Past Entries</h3>
          <div className="entries-list">
            {getEntryDates().length === 0 ? (
              <div className="empty-sidebar">
                <p>No entries yet</p>
                <span>📝</span>
              </div>
            ) : (
              getEntryDates().map((date) => {
                const preview = getEntryPreview(date);
                return (
                  <div
                    key={date}
                    className={`entry-item ${selectedDate === date ? "active" : ""}`}
                    onClick={() => setSelectedDate(date)}
                  >
                    <div className="entry-date">
                      <span className="entry-day">
                        {new Date(date).getDate()}
                      </span>
                      <div className="entry-month">
                        {new Date(date).toLocaleDateString('en-US', { month: 'short' })}
                      </div>
                    </div>
                    <div className="entry-preview">
                      <div className="entry-mood">{preview.mood}</div>
                      <p>{preview.content.substring(0, 10)}...</p>
                      <div className="entry-footer-sidebar">
                        <span className="entry-words">{preview.wordCount} words</span>
                        <button
                          className="delete-entry-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteEntry(date);
                          }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journal;
