import { useEffect, useState } from "react";
import { moveToTrash } from "../trashService";

const STORAGE_KEY = "studyroom_todos";

const TodoModal = ({ onClose }) => {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }, [todos]);

    // Listen for changes (to handle restores from Trash)
    useEffect(() => {
        const handleStorageChange = () => {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) setTodos(JSON.parse(saved));
        };
        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const addTask = () => {
        if (!task.trim()) return;

        setTodos([
            ...todos,
            { id: Date.now(), text: task, completed: false }
        ]);
        setTask("");
    };

    const toggleComplete = (id) => {
        setTodos(
            todos.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    const deleteTask = (id) => {
        const item = todos.find(t => t.id === id);
        if (item) {
            moveToTrash(item, STORAGE_KEY, "Todo");
        }
        setTodos(todos.filter((t) => t.id !== id));
    };

    return (
        <div className="todo-overlay">
            <div className="todo-modal">

                <header>
                    <h2>📝 Whiteboard Todos</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </header>

                <div className="todo-input">
                    <input
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="Write a new task..."
                        onKeyDown={(e) => e.key === "Enter" && addTask()}
                    />
                    <button onClick={addTask}>Add</button>
                </div>

                <ul className="todo-list">
                    {todos.map((t) => (
                        <li key={t.id} className={t.completed ? "done" : ""}>
                            <span onClick={() => toggleComplete(t.id)}>
                                {t.text}
                            </span>

                            <button onClick={() => deleteTask(t.id)}>🗑️</button>
                        </li>
                    ))}
                </ul>

                {todos.length === 0 && (
                    <p className="empty">No tasks yet. Stay productive 💜</p>
                )}

            </div>
        </div>
    );
};

export default TodoModal;
