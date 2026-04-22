/**
 * Footer component
 *
 * Displays avenues to contact you with quantum physics themed design.
 * Contact information is passed in from the App component that
 * renders the Footer.
 *
 * If a social value has an empty string it will not be displayed.
 */
import React from "react";

/**
 * Quantum Physics themed icons as SVG components
 */

const QuantumAtomIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="15" cy="15" r="3" fill="#3dd9e8"/>
    <circle cx="15" cy="15" r="10" fill="none" stroke="#3dd9e8" strokeWidth="1.5"/>
    <circle cx="20" cy="12" r="1.5" fill="#3dd9e8"/>
    <circle cx="10" cy="12" r="1.5" fill="#3dd9e8"/>
    <circle cx="15" cy="22" r="1.5" fill="#3dd9e8"/>
  </svg>
);

const QuantumWaveIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 15 Q8 10, 12 15 T20 15 T28 15" stroke="#3dd9e8" strokeWidth="2" fill="none"/>
    <circle cx="5" cy="15" r="2" fill="#3dd9e8"/>
    <circle cx="28" cy="15" r="2" fill="#3dd9e8"/>
  </svg>
);

const QuantumEntanglementIcon = () => (
  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="3" fill="none" stroke="#3dd9e8" strokeWidth="1.5"/>
    <circle cx="22" cy="22" r="3" fill="none" stroke="#3dd9e8" strokeWidth="1.5"/>
    <line x1="11" y1="11" x2="19" y2="19" stroke="#3dd9e8" strokeWidth="1.5"/>
  </svg>
);

const Footer = (props) => {
  const {
    email,
    gitHub,
    linkedIn,
    name,
    primaryColor,
  } = props;

  return (
    <div
      id="footer"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "2.5rem",
        padding: "5rem 0 3rem",
        backgroundColor: primaryColor,
        width: "100vw"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "2.5rem",
          flexWrap: "wrap",
        }}
      >
        {email && (
          <a 
            href={`mailto:${email}`}
            title="Email"
            className="quantum-icon"
            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <QuantumAtomIcon />
          </a>
        )}
        {gitHub && (
          <a 
            href={gitHub} 
            target="_blank" 
            rel="noopener noreferrer"
            title="GitHub"
            className="quantum-icon"
            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <QuantumWaveIcon />
          </a>
        )}
        {linkedIn && (
          <a
            href={linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
            className="quantum-icon"
            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <QuantumEntanglementIcon />
          </a>
        )}
      </div>
      <p className="small" style={{ marginTop: 0, color: "#3dd9e8" }}>
        Created by {name} 👨‍💻
      </p>
    </div>
  );
};

export default Footer;
