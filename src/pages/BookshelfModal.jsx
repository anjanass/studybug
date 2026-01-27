import { useEffect, useState } from "react";
import { moveToTrash } from "../trashService";

const STORAGE_KEY = "studyroom_bookshelf";

const BookshelfModal = ({ onClose }) => {
    // Initialize state from localStorage
    const [files, setFiles] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    });

    // Save to localStorage whenever files change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
    }, [files]);

    // Listen for changes (to handle restores from Trash)
    useEffect(() => {
        const handleStorageChange = () => {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) setFiles(JSON.parse(saved));
        };
        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const handleUpload = (e) => {
        const uploadedFiles = Array.from(e.target.files);

        uploadedFiles.forEach((file) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFiles((prev) => [
                    ...prev,
                    {
                        id: crypto.randomUUID(),
                        name: file.name,
                        type: file.type,
                        date: new Date().toLocaleDateString(),
                        url: reader.result,
                    },
                ]);
            };
            reader.readAsDataURL(file);
        });
    };

    const deleteFile = (id) => {
        const item = files.find(f => f.id === id);
        if (item) {
            moveToTrash(item, STORAGE_KEY, "File");
        }
        setFiles((prev) => prev.filter((f) => f.id !== id));
    };

    return (
        <div className="bookshelf-overlay">
            <div className="bookshelf-modal">

                <header>
                    <h2>📚 My Bookshelf</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </header>

                <label className="upload-btn">
                    Upload Files
                    <input
                        type="file"
                        multiple
                        accept=".pdf,image/*,.txt"
                        hidden
                        onChange={handleUpload}
                    />
                </label>

                <div className="file-grid">
                    {files.length === 0 && (
                        <p className="empty">No files yet. Upload to start reading 📖</p>
                    )}

                    {files.map((file) => (
                        <div key={file.id} className="file-card">
                            <div
                                className="file-preview"
                                onClick={() => window.open(file.url, "_blank")}
                            >
                                📄
                            </div>

                            <div className="file-info">
                                <span className="file-name">{file.name}</span>
                                <span className="file-date">{file.date}</span>
                            </div>

                            <button
                                className="delete-btn"
                                onClick={() => deleteFile(file.id)}
                            >
                                🗑️
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default BookshelfModal;
