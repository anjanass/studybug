import { useState, useEffect } from "react";
import "../styles/Journal.css";

const Journal = () => {
  const today = new Date();
  const dateKey = today.toDateString(); // unique key per day

  const [entry, setEntry] = useState("");
  const [journal, setJournal] = useState({});

  // Load journal
  useEffect(() => {
    const savedJournal =
      JSON.parse(localStorage.getItem("studybug_journal")) || {};
    setJournal(savedJournal);
    setEntry(savedJournal[dateKey] || "");
  }, [dateKey]);

  // Save journal
  const saveEntry = () => {
    const updatedJournal = {
      ...journal,
      [dateKey]: entry,
    };
    setJournal(updatedJournal);
    localStorage.setItem("studybug_journal", JSON.stringify(updatedJournal));
    alert("Journal saved for today!");
  };

  return (
    <div className="journal-page">
      <h1>📔 Daily Journal</h1>

      <h3>
        {today.toLocaleDateString()} —{" "}
        {today.toLocaleDateString("en-US", { weekday: "long" })}
      </h3>

      <textarea
        placeholder="Write about your day..."
        value={entry}
        onChange={(e) => setEntry(e.target.value)}
      />

      <button onClick={saveEntry}>Save Journal</button>

      <h2>📅 Past Entries</h2>
      <ul>
        {Object.keys(journal).map((date) => (
          <li key={date}>{date}</li>
        ))}
      </ul>
    </div>
  );
};

export default Journal;
