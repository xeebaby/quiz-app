// src/pages/Home.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState("easy");

  const handleStartQuiz = () => {
    navigate(`/quiz?amount=${numQuestions}&difficulty=${difficulty}`);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-700 px-6 sm:px-12">
      <h1 className="text-white text-4xl sm:text-5xl font-extrabold mb-10 text-center max-w-lg">
        Welcome to the Quiz App
      </h1>

      <div className="w-full max-w-md bg-white rounded-xl p-8 shadow-lg">
        <label
          htmlFor="numQuestions"
          className="block mb-2 text-gray-700 font-semibold text-lg"
        >
          Number of Questions
        </label>
        <select
          id="numQuestions"
          value={numQuestions}
          onChange={(e) => setNumQuestions(e.target.value)}
          className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        >
          {[5, 10, 15].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>

        <label
          htmlFor="difficulty"
          className="block mb-2 text-gray-700 font-semibold text-lg"
        >
          Difficulty
        </label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="w-full mb-8 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        >
          {["easy", "medium", "hard"].map((level) => (
            <option key={level} value={level}>
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </option>
          ))}
        </select>

        <button
          onClick={handleStartQuiz}
          className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg shadow-md hover:bg-indigo-700 transition"
          aria-label="Start Quiz"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default Home;
