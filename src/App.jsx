QuizApp.jsx
import { useState } from "react";
import { Options } from "./components/Options";
import './index.css';

function QuizApp() {
  const [mcqs, setMcqs] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);

  async function getQuizQuestions() {
    const data = await fetch(
      "https://opentdb.com/api.php?amount=10&category=9&difficulty=easy&type=multiple"
    );
    const questions = await data.json();
    setMcqs(questions.results);
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswer("");
    setShowResult(false);
  }

  function nextQuestion() {
    const isCorrect =
      mcqs[currentQuestionIndex]?.correct_answer === answer;
    if (isCorrect) setScore((s) => s + 10);

    if (currentQuestionIndex < mcqs.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setAnswer("");
    } else {
      setQuizStarted(false);
      setShowResult(true);
    }
  }

  function handleAnswer(answer) {
    setAnswer(answer);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-4">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-6 text-center">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">🎯 Quiz App</h1>

        {!quizStarted && !showResult && (
          <button
            onClick={getQuizQuestions}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
          >
            Start Quiz
          </button>
        )}

        {quizStarted && mcqs.length > 0 && (
          <>
            <h3 className="text-lg text-gray-600 mb-2">
              Question {currentQuestionIndex + 1} of {mcqs.length}
            </h3>
            <h2
              className="text-xl font-medium text-gray-800 mb-6"
              dangerouslySetInnerHTML={{
                __html: mcqs[currentQuestionIndex].question,
              }}
            />

            <Options
              groupName={`q-${currentQuestionIndex}`}
              correctAnswer={mcqs[currentQuestionIndex].correct_answer}
              incorrectAnswers={
                mcqs[currentQuestionIndex].incorrect_answers
              }
              onAnswer={handleAnswer}
              answer={answer}
            />

            <button
              onClick={nextQuestion}
              disabled={!answer}
              className={`mt-6 px-6 py-3 rounded-xl font-semibold transition ${
                answer
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              Next Question →
            </button>
          </>
        )}

        {showResult && (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Your Score: {score}
            </h2>
            {score > 50 ? (
              <img
                src="https://gifdb.com/images/high/happy-steve-carell-187f3vn0ul880c3q.gif"
                alt="happy"
                className="mx-auto rounded-xl shadow-md"
              />
            ) : (
              <img
                src="https://media.tenor.com/G_6Rpef99_IAAAAM/crying-sad-shayari-life.gif"
                alt="sad"
                className="mx-auto rounded-xl shadow-md"
              />
            )}
            <button
              onClick={getQuizQuestions}
              className="mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition"
            >
              Play Again 🔄
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default QuizApp;
