import { useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

import Navbar from "../components/Navbar";
import { auth } from "../firebase/firebase";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state;

  if (!result) {
    return (
      <>
        <Navbar />

        <div
          className="page-container"
          style={{
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <h2>No Result Found</h2>

          <button
            onClick={() => navigate("/quiz")}
            style={{
              padding: "12px 25px",
              border: "none",
              borderRadius: "10px",
              background: "#2563eb",
              color: "#ffffff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Go To Quiz
          </button>
        </div>
      </>
    );
  }

  const {
    totalMarks,
    obtainedMarks,
    correctAnswers,
    wrongAnswers,
    percentage,
    status,
  } = result;

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <>
      <Navbar />

      <div
        className="fade-in"
        style={{
          width: "92%",
          maxWidth: "950px",
          margin: "40px auto",
        }}
      >
        {/* Header */}

        <div
          style={{
            background:
              status === "Pass"
                ? "linear-gradient(135deg,#16a34a,#22c55e)"
                : "linear-gradient(135deg,#dc2626,#ef4444)",
            color: "#ffffff",
            padding: "35px",
            borderRadius: "20px",
            textAlign: "center",
            boxShadow: "0 10px 25px rgba(0,0,0,.15)",
          }}
        >
          <h1
            style={{
              fontSize: "34px",
              marginBottom: "10px",
            }}
          >
            Quiz Completed 🎉
          </h1>

          <h2>
            {status === "Pass"
              ? "Congratulations! You Passed"
              : "Better Luck Next Time"}
          </h2>
        </div>

        {/* Result Cards */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
            marginTop: "35px",
          }}
        >
          <ResultCard
            title="Total Marks"
            value={totalMarks}
            color="#2563eb"
          />

          <ResultCard
            title="Obtained Marks"
            value={obtainedMarks}
            color="#16a34a"
          />

          <ResultCard
            title="Correct Answers"
            value={correctAnswers}
            color="#059669"
          />

          <ResultCard
            title="Wrong Answers"
            value={wrongAnswers}
            color="#dc2626"
          />

          <ResultCard
            title="Percentage"
            value={`${percentage}%`}
            color="#7c3aed"
          />

          <ResultCard
            title="Status"
            value={status}
            color={
              status === "Pass"
                ? "#16a34a"
                : "#dc2626"
            }
          />
        </div>

        {/* Buttons */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "40px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => navigate("/quiz")}
            style={{
              padding: "14px 30px",
              border: "none",
              borderRadius: "10px",
              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",
              color: "#ffffff",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            Retake Quiz
          </button>

          <button
            onClick={handleLogout}
            style={{
              padding: "14px 30px",
              border: "none",
              borderRadius: "10px",
              background: "#111827",
              color: "#ffffff",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

function ResultCard({
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "25px",
        borderRadius: "18px",
        textAlign: "center",
        boxShadow:
          "0 8px 20px rgba(0,0,0,.08)",
      }}
    >
      <h4
        style={{
          color: "#6b7280",
          marginBottom: "12px",
        }}
      >
        {title}
      </h4>

      <h2
        style={{
          color: color,
          fontSize: "32px",
        }}
      >
        {value}
      </h2>
    </div>
  );
}

export default Result;