import { useState } from "react";
import Question from "./Question";

export default function Quiz({ questions }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option) => {
    if (option === questions[index].answer) {
      setScore((prev) => prev + 1);
    }

    setIndex((prev) => prev + 1);
  };

  const handleRestart = () => {
    setIndex(0);
    setScore(0);
  };

  return (
    <div>
      {index < questions.length ? (
        <Question data={questions} onAnswer={handleAnswer} index={index} />
      ) : (
        <div className="flex flex-col items-center justify-center gap-5">
          <h2>Quiz Is Finished</h2>
          <p>
            Your Score is {score} out of {questions.length}
          </p>
          <button
            className="bg-black/70 text-white shadow-md rounded-md text-xl  cursor-pointer p-4 hover:bg-black transition-all duration-200 ease-in"
            onClick={handleRestart}
          >
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
}
