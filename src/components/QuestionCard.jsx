import React, { useState, useEffect } from "react";

export default function QuestionCard({ question, number, total, onAnswer }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(null); // reset when new question
  }, [question]);

  function handleSelect(option) {
    if (selected) return;
    setSelected(option);
    onAnswer(option);
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md text-center">
      <h2 className="text-xl font-semibold mb-4">
        Question {number} of {total}
      </h2>
      <p className="mb-6 text-gray-800">{question.question}</p>

      <div className="flex flex-col gap-3">
        {question.options.map((opt) => {
          const isCorrect = opt === question.correct;
          const isSelected = opt === selected;
          let style = "py-2 px-3 rounded-lg border transition ";

          if (selected) {
            if (isSelected && isCorrect) style += "bg-green-200 border-green-500";
            else if (isSelected && !isCorrect) style += "bg-red-200 border-red-500";
            else if (isCorrect) style += "bg-green-50 border-green-300";
            else style += "bg-gray-100 border-gray-300";
          } else {
            style += "hover:bg-indigo-50 border-gray-300";
          }

          return (
            <button key={opt} onClick={() => handleSelect(opt)} className={style}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
