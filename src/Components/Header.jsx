/**
 * Header component
 *
 * Top navigation bar for your site. Set to remain visible as the
 * user scrolls so that they can constantly reach any part of your page.
 */
import React from "react";

const Header = ({ onNavigate }) => {
  const handleNavigation = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const navItems = [
    { label: "Home", page: "home" },
    { label: "About", page: "about" },
    { label: "Portfolio", page: "portfolio" },
    { label: "Hobbies", page: "hobbies" },
    { label: "Riddles", page: "riddles" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        background: "rgba(10, 20, 40, 0.9)",
        padding: "1rem",
        top: 0,
        width: "100%",
        zIndex: 10,
        borderBottom: "1px solid #3dd9e8",
        boxShadow: "0 0 10px rgba(61, 217, 232, 0.2)",
        flexWrap: "wrap",
      }}
    >
      {navItems.map((item) => (
        <button
          key={item.page}
          onClick={() => handleNavigation(item.page)}
          style={{
            background: "transparent",
            border: "1px solid #3dd9e8",
            color: "#3dd9e8",
            padding: "0.5rem 1rem",
            cursor: "pointer",
            borderRadius: "5px",
            fontFamily: '"Fira Code", monospace',
            transition: "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#7b68ee";
            e.target.style.color = "#0a1428";
            e.target.style.borderColor = "#7b68ee";
            e.target.style.transform = "translateY(-3px)";
            e.target.style.boxShadow = "0 10px 20px rgba(123, 104, 238, 0.3)";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "#3dd9e8";
            e.target.style.borderColor = "#3dd9e8";
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default Header;
