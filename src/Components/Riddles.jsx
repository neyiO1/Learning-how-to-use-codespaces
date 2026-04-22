/**
 * Riddles & Games component
 * Interactive riddles and quantum physics challenges
 */

import React, { useState } from "react";

const riddlesList = [
  {
    id: 1,
    riddle: "I'm a mathematical concept that describes the state of multiple possibilities at once. What am I?",
    answer: "superposition",
    hint: "Schrödinger's cat relates to this...",
    difficulty: "Medium"
  },
  {
    id: 2,
    riddle: "I'm the smallest unit of quantum information. What am I called?",
    answer: "qubit",
    hint: "I'm similar to a 'bit' but more powerful...",
    difficulty: "Easy"
  },
  {
    id: 3,
    riddle: "Einstein called me 'spooky action at a distance.' What am I?",
    answer: "entanglement",
    hint: "Two particles can be mysteriously connected...",
    difficulty: "Hard"
  },
  {
    id: 4,
    riddle: "I'm the energy level gap in an atom. What am I?",
    answer: "band gap",
    hint: "I determine if something is a conductor or semiconductor...",
    difficulty: "Hard"
  },
  {
    id: 5,
    riddle: "I'm the principle that states you can't know both position and momentum precisely. Who am I?",
    answer: "heisenberg",
    hint: "My name is a famous uncertainty principle...",
    difficulty: "Medium"
  },
];

const Riddles = () => {
  const [currentRiddle, setCurrentRiddle] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);

  const handleCheckAnswer = () => {
    const correct = userAnswer.toLowerCase().trim() === riddlesList[currentRiddle].answer.toLowerCase();
    setIsCorrect(correct);
    if (correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentRiddle < riddlesList.length - 1) {
      setCurrentRiddle(currentRiddle + 1);
      setUserAnswer("");
      setShowHint(false);
      setIsCorrect(null);
    }
  };

  const handleReset = () => {
    setCurrentRiddle(0);
    setUserAnswer("");
    setShowHint(false);
    setIsCorrect(null);
    setScore(0);
  };

  const riddle = riddlesList[currentRiddle];

  return (
    <section className="padding" id="riddles">
      <h2 style={{ textAlign: "center", marginBottom: "2rem", animation: "slideInFromLeft 0.8s ease-out forwards" }}>🧩 Quantum Physics Riddles</h2>
      <div className="riddles-container">
        <div className="riddle-card" style={{ animation: "slideInFromRight 0.8s ease-out forwards" }}>
          <div className="riddle-progress">
            Riddle {currentRiddle + 1} of {riddlesList.length} | Score: {score}
          </div>
          
          <div className="riddle-content">
            <p className="riddle-question">{riddle.riddle}</p>
            <p className="difficulty-badge">{riddle.difficulty}</p>
          </div>

          {showHint && (
            <div className="hint-box" style={{ animation: "fadeIn 0.3s ease-out forwards" }}>
              💡 Hint: {riddle.hint}
            </div>
          )}

          <input
            type="text"
            placeholder="Type your answer..."
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleCheckAnswer()}
            className="riddle-input"
            disabled={isCorrect !== null}
          />

          {isCorrect !== null && (
            <div className={`result-message ${isCorrect ? "correct" : "incorrect"}`} style={{ animation: "fadeIn 0.3s ease-out forwards" }}>
              {isCorrect ? "✓ Correct!" : `✗ Incorrect. The answer is: ${riddle.answer}`}
            </div>
          )}

          <div className="riddle-buttons">
            <button className="riddle-btn hint-btn" onClick={() => setShowHint(!showHint)}>
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
            <button className="riddle-btn check-btn" onClick={handleCheckAnswer} disabled={isCorrect !== null || !userAnswer}>
              Check Answer
            </button>
            <button
              className="riddle-btn next-btn"
              onClick={handleNext}
              disabled={currentRiddle === riddlesList.length - 1}
            >
              Next Riddle
            </button>
          </div>

          {currentRiddle === riddlesList.length - 1 && isCorrect !== null && (
            <button className="riddle-btn reset-btn" onClick={handleReset}>
              Play Again
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Riddles;
