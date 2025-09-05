import React, { useState } from "react";
import Quiz from "./components/Quiz";
import Results from "./components/Results";

function App() {
  const [showResults, setShowResults] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);

  const handleFinish = (qs, ans) => {
    setQuestions(qs);
    setAnswers(ans);
    setShowResults(true);
  };

  const handleRestart = () => {
    setShowResults(false);
    setQuestions([]);
    setAnswers([]);
  };

  return (
    <div>
      {showResults ? (
        <Results
          questions={questions}
          answers={answers}
          onRestart={handleRestart}
        />
      ) : (
        <Quiz onFinish={handleFinish} />
      )}
    </div>
  );
}

export default App;
