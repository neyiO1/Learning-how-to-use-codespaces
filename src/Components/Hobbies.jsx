/**
 * Hobbies component
 * Interactive code-themed hobbies section
 */

import React, { useState } from "react";

const hobbyList = [
  {
    id: 1,
    name: "<sprinting />",
    description: "Running fast like optimized code",
    emoji: "🏃",
    details: "100m and relay sprints - breaking barriers in athletics"
  },
  {
    id: 2,
    name: "<basketball />",
    description: "Transition-first guard strategy",
    emoji: "🏀",
    details: "Playing as a transition-first shooting guard, executing plays with precision"
  },
  {
    id: 3,
    name: "<debugging />",
    description: "Finding bugs in code and life",
    emoji: "🐛",
    details: "Passionate about solving complex problems and edge cases"
  },
  {
    id: 4,
    name: "<learning />",
    description: "Continuous knowledge acquisition",
    emoji: "📚",
    details: "Always exploring new technologies, frameworks, and innovations"
  },
  {
    id: 5,
    name: "<mentoring />",
    description: "Guiding the next generation",
    emoji: "👨‍🏫",
    details: "Coaching students and sharing knowledge for their success"
  },
  {
    id: 6,
    name: "<innovation />",
    description: "Building transformative solutions",
    emoji: "💡",
    details: "Creating tech solutions that bridge complex data with real-world impact"
  },
];

const Hobbies = () => {
  const [activeHobby, setActiveHobby] = useState(null);

  return (
    <section className="padding" id="hobbies">
      <h2 style={{ textAlign: "center", marginBottom: "3rem", animation: "slideInFromLeft 0.8s ease-out forwards" }}>$ cat hobbies.txt</h2>
      <div className="hobbies-grid">
        {hobbyList.map((hobby, index) => (
          <div
            key={hobby.id}
            className={`hobby-card ${activeHobby === hobby.id ? "active" : ""}`}
            onClick={() => setActiveHobby(activeHobby === hobby.id ? null : hobby.id)}
            style={{
              animation: `slideInFromRight 0.6s ease-out ${index * 0.1}s forwards`,
              opacity: 0
            }}
          >
            <div className="hobby-header">
              <span className="hobby-emoji">{hobby.emoji}</span>
              <h3>{hobby.name}</h3>
            </div>
            <p className="hobby-description">{hobby.description}</p>
            {activeHobby === hobby.id && (
              <p className="hobby-details" style={{ animation: "fadeIn 0.3s ease-out forwards" }}>{hobby.details}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hobbies;
