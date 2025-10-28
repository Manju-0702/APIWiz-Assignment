import React from "react";

function Header({ dark, setDark }) {
  return (
    <header>
      <h1>APIWiz Frontend Assignment</h1>
      <button
        onClick={() => setDark(!dark)}
        style={{
          background: "transparent",
          border: "2px solid white",
          color: "white",
          padding: "6px 14px",
          borderRadius: 6,
          cursor: "pointer",
          fontWeight: "500",
        }}
      >
        {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
}

export default Header;
