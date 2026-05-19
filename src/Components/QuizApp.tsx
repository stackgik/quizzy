import { useQuiz } from "../contexts/QuizContext";
import StartScreen from "./StartScreen";
import ActiveQuiz from "./ActiveQuiz";
import CompletionScreen from "./CompletionScreen";
import Loader from "./Loader";
import ErrorMsg from "./ErrorMsg";

function QuizApp() {
  const { status, category } = useQuiz();

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-dot" />
          Quizzy
        </div>
        <span className="category-badge">{category}</span>
      </header>

      <main className="main-card">
        {status === "loading" && <Loader />}
        {status === "error" && <ErrorMsg />}
        {status === "ready" && <StartScreen />}
        {status === "active" && <ActiveQuiz />}
        {status === "finished" && <CompletionScreen />}
      </main>
    </div>
  );
}

export default QuizApp;
