import { useState } from "react";
import BookshelfModal from "./BookshelfModal";
import CalendarModal from "./CalenderModal";
import TodoModal from "./TodoModal";
import SpotifyModal from "./SpotifyModal";
import TrashModal from "./TrashModal";
import "../styles/Bookshelf.css";
import "../styles/CalenderModal.css";
import "../styles/TodoModal.css";
import "../styles/SpotifyModal.css";
import "../styles/TrashModal.css";

const StudyRoom = () => {
  const [isBookshelfOpen, setIsBookshelfOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isTodoOpen, setIsTodoOpen] = useState(false);
  const [isSpotifyOpen, setIsSpotifyOpen] = useState(false);
  const [isTrashOpen, setIsTrashOpen] = useState(false);

  return (
    <div className="app">

      {/* VIDEO BACKGROUND */}
      <video
        className="room-video"
        src="/assets/video.mp4"
        autoPlay
        muted
        loop
      />

      {/* HOTSPOTS */}
{/* 🎧 HEADPHONE */}
      <div
        className="hotspot headphone"
        onClick={() => setIsSpotifyOpen(true)}
      />
    
      {/* 📅 CALENDAR */}
      <div
        className="hotspot calendar"
        onClick={() => setIsCalendarOpen(true)}
      />

      {/* 📚 BOOKSHELF */}
      <div
        className="hotspot bookshelf"
        onClick={() => setIsBookshelfOpen(true)}
      />

      {/* 📝 WHITEBOARD → TODO */}
      <div
        className="hotspot whiteboard"
        onClick={() => setIsTodoOpen(true)}
      />

      <div
        className="hotspot dustbin"
        onClick={() => setIsTrashOpen(true)}
      />

      <div className="hotspot cat" />

      {/* BOOKSHELF MODAL */}
      {isBookshelfOpen && (
        <BookshelfModal onClose={() => setIsBookshelfOpen(false)} />
      )}

      {isCalendarOpen && (
        <CalendarModal onClose={() => setIsCalendarOpen(false)} />
      )}

       {isTodoOpen && (
        <TodoModal onClose={() => setIsTodoOpen(false)} />
      )}

      {isSpotifyOpen && (
        <SpotifyModal onClose={() => setIsSpotifyOpen(false)} />
      )}
  

      {isTrashOpen && (
        <TrashModal onClose={() => setIsTrashOpen(false)} />
      )}
    </div>
  );
};

export default StudyRoom;
