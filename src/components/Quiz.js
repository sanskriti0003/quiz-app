



import React, { useState, useEffect } from "react";
import { fetchQuestions } from "../api/triviaApi";

function Quiz({ onFinish }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Timer state
  const [timeLeft, setTimeLeft] = useState(30);

  // Load questions
  useEffect(() => {
    fetchQuestions(5, "easy").then((qs) => {
      setQuestions(qs);
      setLoading(false);
    });
  }, []);

  // Reset timer on every question change
  useEffect(() => {
    setTimeLeft(30);
  }, [current]);

  // Countdown effect
  useEffect(() => {
    if (timeLeft === 0) {
      handleNext(); // Auto move when time runs out
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSelect = (option) => setSelected(option);

  const handleNext = () => {
    setAnswers([...answers, selected]);
    setSelected(null);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      onFinish(questions, [...answers, selected]);
    }
  };

  if (loading) return <div>Loading...</div>;
  const q = questions[current];

  return (
    <div className="app-container">
      <h1>Quiz App</h1>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        ></div>
      </div>
      <p className="progress">
        Question {current + 1} of {questions.length}
      </p>

      {/* Timer */}
      <div className="timer">
        ⏱️ Time Left: <b>{timeLeft}s</b>
      </div>
      <div className="timer-bar">
        <div
          className="timer-fill"
          style={{ width: `${(timeLeft / 30) * 100}%` }}
        ></div>
      </div>

      {/* Question */}
      <div
        className="question"
        dangerouslySetInnerHTML={{ __html: q.question }}
      />

      {/* Options */}
      <div className="options">
        {q?.options?.map((opt) => (
          <button
            key={opt}
            onClick={() => handleSelect(opt)}
            className={selected === opt ? "selected" : ""}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Next/Finish button */}
      <button
        className="action-btn"
        disabled={!selected}
        onClick={handleNext}
      >
        {current + 1 === questions.length ? "Finish" : "Next"}
      </button>
    </div>
  );
}

export default Quiz;




// import React, { useState, useEffect } from "react";
// import { fetchQuestions } from "../api/triviaApi";

// function Quiz({ onFinish }) {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [answers, setAnswers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Timer state
//   const [timeLeft, setTimeLeft] = useState(30);

//   // Load questions
//   useEffect(() => {
//     fetchQuestions(5, "easy").then((qs) => {
//       setQuestions(qs || []); // agar null/undefined aaye to empty array
//       setLoading(false);
//     });
//   }, []);

//   // Reset timer on every question change
//   useEffect(() => {
//     setTimeLeft(30);
//   }, [current]);

//   // Countdown effect
//   useEffect(() => {
//     if (timeLeft === 0) {
//       handleNext(); // Auto move when time runs out
//       return;
//     }

//     const timer = setInterval(() => {
//       setTimeLeft((prev) => prev - 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [timeLeft]);

//   const handleSelect = (option) => setSelected(option);

//   const handleNext = () => {
//     setAnswers((prev) => [...prev, selected]); // functional update
//     setSelected(null);

//     if (current + 1 < questions.length) {
//       setCurrent((prev) => prev + 1);
//     } else {
//       onFinish(questions, [...answers, selected]);
//     }
//   };

//   if (loading) return <div>Loading...</div>;
//   if (!questions || questions.length === 0) {
//     return <div>⚠️ No questions available. Please try again later.</div>;
//   }

//   const q = questions[current];

//   return (
//     <div className="app-container">
//       <h1>Quiz App</h1>

//       {/* Progress Bar */}
//       <div className="progress-bar">
//         <div
//           className="progress-fill"
//           style={{ width: `${((current + 1) / questions.length) * 100}%` }}
//         ></div>
//       </div>
//       <p className="progress">
//         Question {current + 1} of {questions.length}
//       </p>

//       {/* Timer */}
//       <div className="timer">
//         ⏱️ Time Left: <b>{timeLeft}s</b>
//       </div>
//       <div className="timer-bar">
//         <div
//           className="timer-fill"
//           style={{ width: `${(timeLeft / 30) * 100}%` }}
//         ></div>
//       </div>

//       {/* Question */}
//       <div
//         className="question"
//         dangerouslySetInnerHTML={{ __html: q?.question }}
//       />

//       {/* Options */}
//       <div className="options">
//         {q?.options?.map((opt) => (
//           <button
//             key={opt}
//             onClick={() => handleSelect(opt)}
//             className={selected === opt ? "selected" : ""}
//           >
//             {opt}
//           </button>
//         ))}
//       </div>

//       {/* Next/Finish button */}
//       <button
//         className="action-btn"
//         disabled={!selected}
//         onClick={handleNext}
//       >
//         {current + 1 === questions.length ? "Finish" : "Next"}
//       </button>
//     </div>
//   );
// }

// export default Quiz;
