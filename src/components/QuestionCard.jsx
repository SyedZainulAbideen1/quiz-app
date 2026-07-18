function QuestionCard({
  questionData,
  selectedAnswer,
  handleAnswerSelect,
}) {
  return (
    <div
      className="fade-in"
      style={{
        background: "#ffffff",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        marginTop: "20px",
      }}
    >
      <h2
        style={{
          marginBottom: "25px",
          color: "#1f2937",
          lineHeight: "1.6",
          fontSize: "24px",
        }}
      >
        {questionData.question}
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        {questionData.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswerSelect(option)}
            style={{
              width: "100%",
              textAlign: "left",
              padding: "16px 20px",
              borderRadius: "12px",
              border:
                selectedAnswer === option
                  ? "2px solid #2563eb"
                  : "2px solid #e5e7eb",
              background:
                selectedAnswer === option
                  ? "#dbeafe"
                  : "#ffffff",
              color: "#111827",
              fontSize: "16px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              if (selectedAnswer !== option) {
                e.target.style.background = "#f3f4f6";
              }
            }}
            onMouseLeave={(e) => {
              if (selectedAnswer !== option) {
                e.target.style.background = "#ffffff";
              }
            }}
          >
            <strong
              style={{
                marginRight: "10px",
                color: "#2563eb",
              }}
            >
              {String.fromCharCode(65 + index)}.
            </strong>

            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;