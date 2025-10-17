import React from "react";

export default function Result({ score, total }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <h2 className="text-2xl font-bold mb-3">🎉 Quiz Completed!</h2>
        <p className="text-lg mb-4">
          Your Score: <span className="font-semibold">{score}</span> / {total}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
