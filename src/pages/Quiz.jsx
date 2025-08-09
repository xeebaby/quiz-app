// src/pages/Quiz.jsx
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Quiz = () => {
  const navigate = useNavigate();
  const { search } = useLocation();

  const queryParams = new URLSearchParams(search);
  const amount = queryParams.get("amount") || 5;
  const difficulty = queryParams.get("difficulty") || "easy";

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`
        );
        const data = await res.json();

        const formattedQuestions = data.results.map((q) => {
          const answers = [...q.incorrect_answers];
          const randomIndex = Math.floor(Math.random() * (answers.length + 1));
          answers.splice(randomIndex, 0, q.correct_answer);
          return {
            question: q.question,
            answers,
            correctAnswer: q.correct_answer,
          };
        });

        setQuestions(formattedQuestions);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [amount, difficulty]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <p className="text-xl font-semibold text-gray-700">Loading questions...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <p className="text-xl font-semibold text-red-600">
          No questions found. Try changing the settings.
        </p>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  const handleAnswerSelect = (answer) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    setShowFeedback(true);

    if (answer === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setShowFeedback(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const highScore = Number(localStorage.getItem("highScore") || 0);
      if (score > highScore) {
        localStorage.setItem("highScore", score);
      }
      navigate("/result", { state: { score, total: questions.length } });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="max-w-xl w-full bg-white p-8 rounded-xl shadow-lg">
        {/* Progress */}
        <div className="mb-6 flex justify-between items-center text-gray-700 font-semibold">
          <span>
            Question {currentIndex + 1} / {questions.length}
          </span>
          <span>Score: {score}</span>
        </div>

        {/* Question */}
        <h2
          className="mb-8 text-xl sm:text-2xl font-semibold text-gray-800"
          dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
        />

        {/* Answers */}
        <div className="grid gap-4">
          {currentQuestion.answers.map((answer, idx) => {
            const isCorrect = showFeedback && answer === currentQuestion.correctAnswer;
            const isSelected = answer === selectedAnswer;

            let baseClasses =
              "p-4 rounded-lg font-semibold border transition cursor-pointer select-none";
            let colorClasses = "border-gray-300 bg-white text-gray-800 hover:bg-indigo-100";

            if (showFeedback) {
              if (isCorrect) {
                colorClasses = "bg-green-400 border-green-600 text-white cursor-default";
              } else if (isSelected && !isCorrect) {
                colorClasses = "bg-red-400 border-red-600 text-white cursor-default";
              } else {
                colorClasses = "bg-gray-100 border-gray-200 text-gray-500 cursor-default";
              }
            } else if (isSelected) {
              colorClasses = "bg-indigo-300 border-indigo-600 text-indigo-900";
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswerSelect(answer)}
                disabled={showFeedback}
                className={`${baseClasses} ${colorClasses}`}
                dangerouslySetInnerHTML={{ __html: answer }}
              />
            );
          })}
        </div>

        {/* Next / See Results button */}
        {showFeedback && (
          <button
            onClick={handleNext}
            className="mt-8 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            {currentIndex + 1 === questions.length ? "See Results" : "Next Question"}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
