import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";

const Landing = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate("/auth");
    };

    return (
        <div className="landing-container">
            <div className="landing-content">
                <div className="landing-hero">
                    <h1 className="landing-title">
                        Welcome to <span className="brand">StudyBug</span>
                    </h1>
                    <p className="landing-subtitle">
                        Your ultimate productivity companion for focused studying
                    </p>
                    <p className="landing-description">
                        Transform your study sessions with an interactive virtual study room,
                        smart note-taking, journaling, and productivity tools designed to help
                        you achieve your academic goals.
                    </p>
                    <button className="cta-button" onClick={handleGetStarted}>
                        Let's Get Started
                    </button>
                </div>
                <div className="landing-features">
                    <div className="feature-card">
                        <div className="feature-icon">📚</div>
                        <h3>Interactive Study Room</h3>
                        <p>Immerse yourself in a virtual study environment</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📝</div>
                        <h3>Smart Notes</h3>
                        <p>Organize and manage your study materials efficiently</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">✍️</div>
                        <h3>Journal</h3>
                        <p>Track your progress and reflect on your learning journey</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
