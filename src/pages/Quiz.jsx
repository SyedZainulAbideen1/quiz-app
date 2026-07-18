import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import QuestionCard from "../components/QuestionCard";
import questions from "../data/questions";

function Quiz() {
  const navigate = useNavigate();

  // ===========================
  // State
  // ===========================

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswers, setSelectedAnswers] = useState({});

  // ===========================
  // Current Question
  // ===========================

  const currentQuestionData = questions[currentQuestion];

  const currentSelectedAnswer =
    selectedAnswers[currentQuestion] || "";

  // ===========================
  // Select Answer
  // ===========================

  const handleAnswerSelect = (answer) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion]: answer,
    }));
  };

  // ===========================
  // Previous Question
  // ===========================

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  // ===========================
  // Next Question
  // ===========================

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  // ===========================
  // Submit Quiz
  // ===========================

  const handleSubmit = () => {
    let correctAnswers = 0;

    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.answer) {
        correctAnswers++;
      }
    });

    const totalQuestions = questions.length;

    const wrongAnswers =
      totalQuestions - correctAnswers;

    const obtainedMarks = correctAnswers;

    const totalMarks = totalQuestions;

    const percentage =
      (obtainedMarks / totalMarks) * 100;

    const status =
      percentage >= 50 ? "Pass" : "Fail";

    navigate("/result", {
      state: {
        totalMarks,
        obtainedMarks,
        correctAnswers,
        wrongAnswers,
        percentage: percentage.toFixed(2),
        status,
      },
    });
  };

  return (
    <>
      <Navbar />

      <div
        className="fade-in"
        style={{
          width: "92%",
          maxWidth: "950px",
          margin: "35px auto",
        }}
      >
        {/* Header */}

        <div
          style={{
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "#fff",
            borderRadius: "18px",
            padding: "30px",
            marginBottom: "25px",
            boxShadow:
              "0 10px 25px rgba(37,99,235,.25)",
          }}
        >
          <h1
            style={{
              marginBottom: "10px",
              fontSize: "32px",
            }}
          >
            React Quiz Challenge
          </h1>

          <p
            style={{
              opacity: 0.9,
              fontSize: "16px",
            }}
          >
            Answer all questions carefully and
            check your final score at the end.
          </p>
        </div>

        {/* Progress Section */}

        <div
          style={{
            background: "#ffffff",
            borderRadius: "15px",
            padding: "25px",
            marginBottom: "25px",
            boxShadow:
              "0 6px 20px rgba(0,0,0,.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "15px",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <h2>
              Question {currentQuestion + 1} of{" "}
              {questions.length}
            </h2>

            <h3>
              Answered:{" "}
              {Object.keys(selectedAnswers).length}/
              {questions.length}
            </h3>
          </div>

          <progress
            value={Object.keys(selectedAnswers).length}
            max={questions.length}
            style={{
              width: "100%",
              height: "18px",
            }}
          />
        </div>

        <QuestionCard
          questionData={currentQuestionData}
          selectedAnswer={currentSelectedAnswer}
          handleAnswerSelect={handleAnswerSelect}
        />
                {/* Navigation Buttons */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "30px",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            style={{
              padding: "12px 30px",
              border: "none",
              borderRadius: "10px",
              background:
                currentQuestion === 0
                  ? "#d1d5db"
                  : "#6b7280",
              color: "#ffffff",
              cursor:
                currentQuestion === 0
                  ? "not-allowed"
                  : "pointer",
              fontWeight: "bold",
              fontSize: "15px",
            }}
          >
            ⬅ Previous
          </button>

          {currentQuestion ===
          questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              style={{
                padding: "12px 30px",
                border: "none",
                borderRadius: "10px",
                background:
                  "linear-gradient(135deg,#16a34a,#22c55e)",
                color: "#ffffff",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNext}
              style={{
                padding: "12px 30px",
                border: "none",
                borderRadius: "10px",
                background:
                  "linear-gradient(135deg,#2563eb,#7c3aed)",
                color: "#ffffff",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              Next ➜
            </button>
          )}
        </div>

        {/* Question Number Buttons */}

        <div
          style={{
            marginTop: "40px",
            background: "#ffffff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow:
              "0 6px 20px rgba(0,0,0,.08)",
          }}
        >
          <h3
            style={{
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            Jump To Question
          </h3>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            {questions.map((question, index) => (
              <button
                key={question.id}
                onClick={() =>
                  setCurrentQuestion(index)
                }
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "16px",
                  transition: "0.3s",
                  background:
                    index === currentQuestion
                      ? "#2563eb"
                      : selectedAnswers[index]
                      ? "#16a34a"
                      : "#e5e7eb",
                  color:
                    index === currentQuestion ||
                    selectedAnswers[index]
                      ? "#ffffff"
                      : "#111827",
                }}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
                {/* Quiz Statistics */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginTop: "35px",
          }}
        >
          {/* Total Questions */}

          <div
            style={{
              background: "#ffffff",
              padding: "20px",
              borderRadius: "15px",
              boxShadow:
                "0 6px 18px rgba(0,0,0,.08)",
              textAlign: "center",
            }}
          >
            <h4
              style={{
                color: "#6b7280",
                marginBottom: "10px",
              }}
            >
              Total Questions
            </h4>

            <h2
              style={{
                color: "#2563eb",
              }}
            >
              {questions.length}
            </h2>
          </div>

          {/* Answered */}

          <div
            style={{
              background: "#ffffff",
              padding: "20px",
              borderRadius: "15px",
              boxShadow:
                "0 6px 18px rgba(0,0,0,.08)",
              textAlign: "center",
            }}
          >
            <h4
              style={{
                color: "#6b7280",
                marginBottom: "10px",
              }}
            >
              Answered
            </h4>

            <h2
              style={{
                color: "#16a34a",
              }}
            >
              {Object.keys(selectedAnswers).length}
            </h2>
          </div>

          {/* Remaining */}

          <div
            style={{
              background: "#ffffff",
              padding: "20px",
              borderRadius: "15px",
              boxShadow:
                "0 6px 18px rgba(0,0,0,.08)",
              textAlign: "center",
            }}
          >
            <h4
              style={{
                color: "#6b7280",
                marginBottom: "10px",
              }}
            >
              Remaining
            </h4>

            <h2
              style={{
                color: "#ef4444",
              }}
            >
              {questions.length -
                Object.keys(selectedAnswers).length}
            </h2>
          </div>
        </div>
              </div>
    </>
  );
}

export default Quiz;