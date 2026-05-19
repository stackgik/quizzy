import { useQuiz } from '../contexts/QuizContext';

function StartScreen() {
  const { quizObj, dispatch } = useQuiz();
  const total = quizObj.length;
  const timePerQ = 30;
  const totalMins = Math.floor((total * timePerQ) / 60);

  return (
    <>
      <div className="start-hero">
        <span className="start-trophy">🧠</span>
        <h2 className="start-title">
          Ready to <span>test</span>
          <br />
          your knowledge?
        </h2>
        <p className="start-subtitle">
          {total} questions · {totalMins} minutes · No going back
        </p>
      </div>

      <div className="start-meta">
        <div className="meta-box">
          <span className="meta-val green">{total}</span>
          <span className="meta-label">Questions</span>
        </div>
        <div className="meta-box">
          <span className="meta-val amber">{totalMins}:00</span>
          <span className="meta-label">Time Limit</span>
        </div>
        <div className="meta-box">
          <span className="meta-val accent">4</span>
          <span className="meta-label">Options each</span>
        </div>
      </div>

      <div className="start-rules">
        <div className="rule-item">
          <span className="rule-icon green">✓</span>
          Correct answers are revealed instantly after each selection — learn as you go.
        </div>
        <div className="rule-item">
          <span className="rule-icon amber">⏱</span>
          You have {timePerQ} seconds per question. The timer turns red when time is short.
        </div>
        <div className="rule-item">
          <span className="rule-icon red">✗</span>
          Skipped questions count as wrong. You cannot return to a previous question.
        </div>
        <div className="rule-item">
          <span className="rule-icon purple">📊</span>
          Review all your answers in detail on the results screen.
        </div>
      </div>

      <button className="btn-start" onClick={() => dispatch({ type: 'startQuiz' })}>
        Start Quiz →
      </button>
    </>
  );
}

export default StartScreen;
