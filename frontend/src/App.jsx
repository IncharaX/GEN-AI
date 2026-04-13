import { useState } from "react";
import QuizForm from "./components/QuizForm";
import QuizResults from "./components/QuizResults";
import { generateQuiz } from "./lib/services/quizService";

export default function App() {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async (params) => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateQuiz(params);
      setQuiz(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuiz(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          AI Quiz Generator
        </h1>

        {!quiz ? (
          <>
            <QuizForm onSubmit={handleGenerate} loading={loading} />
            {error && (
              <p className="mt-4 text-sm text-red-600 text-center">{error}</p>
            )}
          </>
        ) : (
          <QuizResults quiz={quiz} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}
