import { useEffect, useState } from "react";

const STORAGE_KEY = "studyroom_calendar_events";

const CalendarModal = ({ onClose }) => {
    const today = new Date();
    const [selectedDate, setSelectedDate] = useState(today);
    const [eventText, setEventText] = useState("");
    const [events, setEvents] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
    });

    // Save to localStorage whenever events change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    }, [events]);

    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startDay = new Date(year, month, 1).getDay();

    const dateKey = selectedDate.toDateString();

    const addEvent = () => {
        if (!eventText.trim()) return;

        setEvents((prev) => ({
            ...prev,
            [dateKey]: [...(prev[dateKey] || []), eventText],
        }));

        setEventText("");
    };

    const deleteEvent = (index) => {
        const updated = [...events[dateKey]];
        updated.splice(index, 1);

        setEvents((prev) => ({
            ...prev,
            [dateKey]: updated,
        }));
    };

    return (
        <div className="calendar-overlay">
            <div className="calendar-modal">

                <header>
                    <h2>📅 Study Calendar</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </header>

                <h3 className="month-title">
                    {selectedDate.toLocaleString("default", { month: "long" })} {year}
                </h3>

                <div className="calendar-grid">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                        <div key={d} className="day-name">{d}</div>
                    ))}

                    {Array(startDay).fill(null).map((_, i) => (
                        <div key={`empty-${i}`} />
                    ))}

                    {Array.from({ length: daysInMonth }, (_, i) => {
                        const date = new Date(year, month, i + 1);
                        const key = date.toDateString();

                        return (
                            <div
                                key={i}
                                className={`day ${key === selectedDate.toDateString() ? "active" : ""
                                    }`}
                                onClick={() => setSelectedDate(date)}
                            >
                                {i + 1}
                                {events[key]?.length > 0 && <span className="dot" />}
                            </div>
                        );
                    })}
                </div>

                <div className="event-section">
                    <h4>{selectedDate.toDateString()}</h4>

                    <div className="event-input">
                        <input
                            value={eventText}
                            onChange={(e) => setEventText(e.target.value)}
                            placeholder="Add deadline or reminder..."
                        />
                        <button onClick={addEvent}>Add</button>
                    </div>

                    <ul className="event-list">
                        {(events[dateKey] || []).map((ev, i) => (
                            <li key={i}>
                                {ev}
                                <button onClick={() => deleteEvent(i)}>🗑️</button>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default CalendarModal;
