// export async function fetchQuestions(amount = 10, difficulty = "easy") {
//   const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`;
//   const res = await fetch(url);
//   const data = await res.json();
//   return data.results.map((q) => ({
//     question: q.question,
//     options: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5),
//     correct: q.correct_answer,
//   }));
// }



// src/api/triviaApi.js
export async function fetchQuestions(amount = 5, difficulty = "easy") {
  const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`;
  const res = await fetch(url);
  const data = await res.json();

  return data.results.map((q) => {
    // Incorrect + correct answers combine
    const options = [...q.incorrect_answers, q.correct_answer];

    // Shuffle options (Fisher–Yates)
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }

    return {
      question: q.question,
      correct: q.correct_answer,
      options, // ✅ always defined
    };
  });
}




// // src/api/triviaApi.js
// export async function fetchQuestions(amount = 5, difficulty = "easy") {
//   const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`;

//   try {
//     const res = await fetch(url);
//     const data = await res.json();

//     // Agar API ne results nahi diya to empty array return karo
//     if (!data || !data.results || data.results.length === 0) {
//       console.error("No questions found from API:", data);
//       return [];
//     }

//     return data.results.map((q) => {
//       const options = [...q.incorrect_answers, q.correct_answer];

//       // shuffle
//       for (let i = options.length - 1; i > 0; i--) {
//         const j = Math.floor(Math.random() * (i + 1));
//         [options[i], options[j]] = [options[j], options[i]];
//       }

//       return {
//         question: q.question,
//         correct: q.correct_answer,
//         options,
//       };
//     });
//   } catch (err) {
//     console.error("Error fetching questions:", err);
//     return []; // error case me bhi empty return karo
//   }
// }

