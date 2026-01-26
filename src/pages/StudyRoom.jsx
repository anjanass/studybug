import { useState } from "react";

const StudyRoom = () => {
  const [message, setMessage] = useState("");

  const open = (msg) => {
    console.log("Clicked:", msg);   // 👈 DEBUG LINE
    setMessage(msg);
  };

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
      <div
        className="hotspot headphone"
        onClick={() => open("🎧 Headphone clicked")}
      />

      <div
        className="hotspot calendar"
        onClick={() => open("📅 Calendar clicked")}
      />

      <div
        className="hotspot bookshelf"
        onClick={() => open("📚 Bookshelf clicked")}
      />

      <div
        className="hotspot whiteboard"
        onClick={() => open("📝 Whiteboard clicked")}
      />

      <div
        className="hotspot dustbin"
        onClick={() => open("🗑️ Dustbin clicked")}
      />

      <div
        className="hotspot cat"
        onClick={() => open("🐱 Cat clicked")}
      />

      {/* TEST OUTPUT */}
      {message && <div className="debug-box">{message}</div>}
    </div>
  );
};

export default StudyRoom;
