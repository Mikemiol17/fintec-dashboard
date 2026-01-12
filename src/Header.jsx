import React, { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header style={{
      background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
      color: "white",
      padding: "1rem 0",
      boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        {/* Logo */}
        <div style={{
          fontSize: "1.5rem",
          fontWeight: "bold",
          fontFamily: "'Poppins', sans-serif",
          letterSpacing: "0.05em",
        }}>
          📊 FinTrack
        </div>

        {/* Desktop Navigation */}
        <nav style={{
          display: isMenuOpen ? "flex" : "none",
          position: "absolute",
          top: "100%",
          left: 0,
          right: 0,
          flexDirection: "column",
          background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
          padding: "1rem",
          gap: "0.5rem",
        }}>
          <a href="#dashboard" style={{ color: "white", textDecoration: "none" }}>Dashboard</a>
          <a href="#analytics" style={{ color: "white", textDecoration: "none" }}>Analytics</a>
          <a href="#predictions" style={{ color: "white", textDecoration: "none" }}>Predictions</a>
          <a href="#business" style={{ color: "white", textDecoration: "none" }}>Business Hub</a>
          <a href="#tutorials" style={{ color: "white", textDecoration: "none" }}>Tutorials</a>
        </nav>

        {/* Right side icons */}
        <div style={{
          display: "flex",
          gap: "1rem",
          alignItems: "center",
        }}>
          <button style={{
            background: "rgba(255, 255, 255, 0.2)",
            border: "none",
            color: "white",
            padding: "0.5rem",
            borderRadius: "0.5rem",
            cursor: "pointer",
            fontSize: "1.25rem",
            transition: "all 0.2s ease",
          }}>
            🔔
          </button>
          <button style={{
            background: "rgba(255, 255, 255, 0.2)",
            border: "none",
            color: "white",
            padding: "0.5rem",
            borderRadius: "0.5rem",
            cursor: "pointer",
            fontSize: "1.25rem",
            transition: "all 0.2s ease",
          }}>
            ⚙️
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              background: "rgba(255, 255, 255, 0.2)",
              border: "none",
              color: "white",
              padding: "0.5rem",
              borderRadius: "0.5rem",
              cursor: "pointer",
              fontSize: "1.25rem",
              display: "none",
            }}>
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}