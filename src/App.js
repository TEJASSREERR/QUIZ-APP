import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Logic",
      "Home Tool Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    id: 2,
    question: "Which hook manages state in React?",
    options: ["useEffect", "useRef", "useState", "useContext"],
    answer: "useState",
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Colorful Style Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    id: 4,
    question: "Which method turns JSON text into a JS object?",
    options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.read()"],
    answer: "JSON.parse()",
  },
  {
    id: 5,
    question: "What does API stand for?",
    options: [
      "App Programming Interface",
      "Applied Program Interaction",
      "Application Programming Interface",
      "Automated Program Integration",
    ],
    answer: "Application Programming Interface",
  },
];

// ── Option Button (Props) ──
function OptionButton({ text, status, onClick }) {
  const colors = {
    default: { background: "#f9f9f9", border: "1px solid #ddd", color: "#333" },
    correct: { background: "#dcfce7", border: "1px solid #4ade80", color: "#166534" },
    wrong:   { background: "#fee2e2", border: "1px solid #f87171", color: "#991b1b" },
  };

  return (
    <button
      onClick={onClick}
      style={{
        ...colors[status],
        width: "100%",
        padding: "12px 16px",
        borderRadius: 8,
        textAlign: "left",
        fontSize: 15,
        cursor: status === "default" ? "pointer" : "not-allowed",
        marginBottom: 10,
        transition: "all 0.2s",
      }}
    >
      {text}
    </button>
  );
}

// ── Result Screen ──
function ResultScreen({ score, total, onRestart }) {
  const percent = Math.round((score / total) * 100);
  const emoji = percent === 100 ? "🏆" : percent >= 60 ? "👍" : "😅";

  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <div style={{ fontSize: 64 }}>{emoji}</div>
      <h2 style={{ fontSize: 28, margin: "16px 0 8px" }}>Quiz Complete!</h2>
      <p style={{ fontSize: 18, color: "#555" }}>
        You scored <strong>{score}</strong> out of <strong>{total}</strong>
      </p>
      <p style={{ fontSize: 15, color: "#888", marginBottom: 32 }}>
        {percent}% correct
      </p>

      {/* Score bar */}
      <div style={{ background: "#eee", borderRadius: 99,
        height: 12, marginBottom: 32 }}>
        <div style={{
          width: `${percent}%`,
          background: percent >= 60 ? "#4ade80" : "#f87171",
          height: "100%", borderRadius: 99,
          transition: "width 0.8s ease"
        }} />
      </div>

      <button
        onClick={onRestart}
        style={{
          background: "#4f46e5", color: "#fff",
          padding: "12px 32px", borderRadius: 8,
          fontSize: 16, border: "none", cursor: "pointer"
        }}
      >
        Restart Quiz
      </button>
    </div>
  );
}

// ── Main App ──
export default function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  const handleAnswer = (option) => {
    if (selected) return; // already answered
    setSelected(option);
    if (option === question.answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  const getStatus = (option) => {
    if (!selected) return "default";
    if (option === question.answer) return "correct";
    if (option === selected) return "wrong";
    return "default";
  };

  if (finished) {
    return (
      <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "sans-serif" }}>
        <ResultScreen
          score={score}
          total={questions.length}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 520, margin: "40px auto",
      fontFamily: "sans-serif", padding: "0 16px" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between",
        alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ margin: 0, color: "#4f46e5" }}>Quiz App</h2>
        <span style={{ fontSize: 14, color: "#888" }}>
          {current + 1} / {questions.length}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ background: "#eee", borderRadius: 99,
        height: 6, marginBottom: 28 }}>
        <div style={{
          width: `${((current + 1) / questions.length) * 100}%`,
          background: "#4f46e5", height: "100%",
          borderRadius: 99, transition: "width 0.4s ease"
        }} />
      </div>

      {/* Score */}
      <p style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>
        Score: {score} ✅
      </p>

      {/* Question */}
      <h3 style={{ fontSize: 18, marginBottom: 20, lineHeight: 1.5 }}>
        {question.question}
      </h3>

      {/* Options */}
      {question.options.map((option) => (
        <OptionButton
          key={option}
          text={option}
          status={getStatus(option)}
          onClick={() => handleAnswer(option)}
        />
      ))}

      {/* Next button — shows after answering */}
      {selected && (
        <button
          onClick={handleNext}
          style={{
            marginTop: 8, width: "100%",
            background: "#4f46e5", color: "#fff",
            padding: "12px 0", borderRadius: 8,
            fontSize: 16, border: "none", cursor: "pointer"
          }}
        >
          {current + 1 >= questions.length ? "See Result" : "Next Question →"}
        </button>
      )}
    </div>
  );
}