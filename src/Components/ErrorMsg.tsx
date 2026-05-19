import { useQuiz } from '../contexts/QuizContext';

function ErrorMsg() {
  const { errorMsg, dispatch } = useQuiz();

  return (
    <div className="error-wrap">
      <span className="error-emoji">⚠️</span>
      <h3 className="error-title">Something went wrong</h3>
      <p className="error-message">{errorMsg ?? 'Could not load questions.'}</p>
      <button className="btn-retry" onClick={() => dispatch({ type: 'loading' })}>
        Try Again
      </button>
    </div>
  );
}

export default ErrorMsg;
