import React from "react";

function Results({ questions, answers, onRestart }) {
  const score = answers.filter((ans, i) => ans === questions[i].correct).length;

  return (
    <div className="app-container">
      <h2>You scored {score}/{questions.length}</h2>
      
      {questions.map((q, i) => (
        <div key={i} className="result-item">
          <div dangerouslySetInnerHTML={{ __html: q.question }} />
          <div>
            Your answer:{" "}
            <span className={answers[i] === q.correct ? "correct" : "incorrect"}>
              {answers[i]}
            </span>
          </div>
          <div>Correct answer: <b>{q.correct}</b></div>
        </div>
      ))}

      <button className="action-btn restart-btn" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}

export default Results;
