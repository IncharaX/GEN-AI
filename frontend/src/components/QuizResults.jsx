import QuizQuestion from "./QuizQuestion";

export default function QuizResults({ quiz, onReset }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{quiz.topic}</h2>
          <p className="text-sm text-gray-500 capitalize">{quiz.difficulty} difficulty</p>
        </div>
        <button
          onClick={onReset}
          className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          New Quiz
        </button>
      </div>

      <div className="space-y-3">
        {quiz.questions.map((q, i) => (
          <QuizQuestion key={i} question={q} index={i} />
        ))}
      </div>
    </div>
  );
}
