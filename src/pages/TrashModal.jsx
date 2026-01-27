import { useEffect, useState } from "react";
import { getTrashItems, restoreItem, deleteForever } from "../trashService";
import "../styles/TrashModal.css";

const TrashModal = ({ onClose }) => {
    const [trash, setTrash] = useState(() => getTrashItems());

    const handleRestore = (item) => {
        restoreItem(item);
        setTrash(getTrashItems());
        // Trigger storage event so other modals can update if they are open
        window.dispatchEvent(new Event("storage"));
    };

    const handleDelete = (id) => {
        deleteForever(id);
        setTrash(getTrashItems());
    };

    return (
        <div className="trash-overlay">
            <div className="trash-modal">
                <header>
                    <h2>🗑️ Trash</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </header>

                <div className="trash-content">
                    {trash.length === 0 ? (
                        <p className="empty">Trash is empty</p>
                    ) : (
                        trash.map(item => (
                            <div key={item.id} className="trash-item">
                                <div className="trash-info">
                                    <strong>{item.name || item.text || "Unnamed Item"}</strong>
                                    <span className="item-meta">{item.type} • {item.deletedAt ? new Date(item.deletedAt).toLocaleDateString() : 'Unknown date'}</span>
                                </div>

                                <div className="actions">
                                    <button className="restore-btn" onClick={() => handleRestore(item)}>Restore</button>
                                    <button className="danger-btn" onClick={() => handleDelete(item.id)}>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <button className="close-all" onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default TrashModal;
