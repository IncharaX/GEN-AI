import { useState } from "react";

export default function QuizQuestion({ question, index }) {
  const [selected, setSelected] = useState(null);
  const isCorrect = selected === question.answer;
  const hasAnswered = selected !== null;

  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <p className="font-medium text-gray-800 mb-3">
        {index + 1}. {question.question}
      </p>
      <div className="space-y-2">
        {question.options.map((option) => {
          let style = "border-gray-200 hover:border-indigo-300";
          if (hasAnswered) {
            if (option === question.answer) {
              style = "border-green-500 bg-green-50 text-green-800";
            } else if (option === selected) {
              style = "border-red-500 bg-red-50 text-red-800";
            } else {
              style = "border-gray-200 opacity-50";
            }
          } else if (option === selected) {
            style = "border-indigo-500 bg-indigo-50";
          }

          return (
            <button
              key={option}
              onClick={() => !hasAnswered && setSelected(option)}
              disabled={hasAnswered}
              className={`w-full text-left px-4 py-2 border rounded-lg transition-colors ${style} disabled:cursor-default`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {hasAnswered && (
        <p className={`mt-2 text-sm font-medium ${isCorrect ? "text-green-600" : "text-red-600"}`}>
          {isCorrect ? "Correct!" : `Wrong — the answer is: ${question.answer}`}
        </p>
      )}
    </div>
  );
}
