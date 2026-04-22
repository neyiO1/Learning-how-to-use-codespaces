/**
 * Landing component
 * Preview page with smooth transitions before entering the main website
 */

import React, { useState } from "react";
import arrowSvg from "../images/down-arrow.svg";

const Landing = ({ onEnter }) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => onEnter(), 600);
  };

  return (
    <section 
      id="landing" 
      className="landing-section"
      style={{
        animation: isExiting ? "twistTurn 0.8s ease-out forwards" : "backflip 1.2s ease-out forwards",
      }}
    >
      <div className="landing-content" style={{
        animation: "slideInFromLeft 1s ease-out forwards"
      }}>
        <div className="quantum-orb" style={{
          animation: "smoothWave 4s ease-in-out infinite"
        }}></div>
        <h1 style={{
          animation: "slideInFromRight 1s ease-out 0.2s forwards",
          opacity: 0
        }}>Welcome to Quantum Code Space</h1>
        <p style={{
          animation: "slideInFromLeft 1s ease-out 0.4s forwards",
          opacity: 0,
          fontSize: "1.2rem",
          marginTop: "1rem",
          color: "#5a9fd4"
        }}>A Portal to Ayomide's Tech Universe</p>
        <button 
          className="enter-button" 
          onClick={handleEnter}
          style={{
            animation: "slideInFromLeft 1s ease-out 0.6s forwards",
            opacity: 0
          }}
        >
          Enter the Matrix
        </button>
        <div className="scroll-indicator" style={{
          animation: "bounce 2s infinite 0.8s"
        }}>
          <img 
            src={arrowSvg} 
            alt="scroll down" 
            onClick={handleEnter}
            style={{ cursor: "pointer" }}
          />
        </div>
      </div>
    </section>
  );
};

export default Landing;
