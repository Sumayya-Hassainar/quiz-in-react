
import React, { useEffect, useState } from "react";
import axios from "axios";
import QuestionCard from "./QuestionCard";
import Result from "./Result";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get("https://opentdb.com/api.php?amount=5&type=multiple");
        const data = res.data.results.map((q) => {
          const options = [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5);
          return {
            question: decodeHTML(q.question),
            correct: decodeHTML(q.correct_answer),
            options: options.map(decodeHTML),
          };
        });
        setQuestions(data);
      } catch (err) {
        console.error("Error fetching quiz:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  function decodeHTML(html) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  }

  function handleAnswer(selected) {
    if (selected === questions[current].correct) {
      setScore((prev) => prev + 1);
    }
    setTimeout(() => setCurrent((prev) => prev + 1), 800);
  }

  if (loading) return <div className="text-center p-10 text-lg">Loading quiz...</div>;

  if (current >= questions.length) {
    return <Result score={score} total={questions.length} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <QuestionCard
        question={questions[current]}
        number={current + 1}
        total={questions.length}
        onAnswer={handleAnswer}
      />
    </div>
  );
}
