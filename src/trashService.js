const TRASH_KEY = "studyroom_trash";

export const getTrashItems = () => {
    try {
        return JSON.parse(localStorage.getItem(TRASH_KEY)) || [];
    } catch {
        return [];
    }
};

export const saveTrashItems = (items) => {
    localStorage.setItem(TRASH_KEY, JSON.stringify(items));
};

export const moveToTrash = (item, originalKey, type) => {
    const trash = getTrashItems();
    const newItem = {
        ...item,
        originalKey,
        type,
        deletedAt: new Date().toISOString()
    };
    saveTrashItems([...trash, newItem]);
};

export const restoreItem = (item) => {
    const trash = getTrashItems().filter(i => i.id !== item.id);
    saveTrashItems(trash);

    // Restore to original storage key
    const originalItems = JSON.parse(localStorage.getItem(item.originalKey)) || [];
    localStorage.setItem(item.originalKey, JSON.stringify([...originalItems, item]));
    return item;
};

export const deleteForever = (id) => {
    const trash = getTrashItems().filter(i => i.id !== id);
    saveTrashItems(trash);
};
