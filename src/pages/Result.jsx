// src/pages/Result.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { score, total } = location.state || { score: 0, total: 0 };

  const highScore = Number(localStorage.getItem("highScore") || 0);

  const handleRestart = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-400 to-blue-500 px-4">
      <div className="max-w-md w-full bg-white rounded-xl p-10 shadow-lg text-center">
        <h1 className="text-5xl font-extrabold text-green-700 mb-6">🎉 Quiz Completed!</h1>
        <p className="text-3xl mb-4 text-gray-800">
          You scored{" "}
          <span className="font-bold text-indigo-600">
            {score} / {total}
          </span>
        </p>
        <p className="text-xl mb-8 text-gray-700">
          Your highest score so far is{" "}
          <span className="font-semibold text-indigo-600">{highScore}</span>
        </p>

        <button
          onClick={handleRestart}
          className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition"
          aria-label="Restart Quiz"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default Result;
