import { useState } from 'react';
import { useQuiz } from '../contexts/QuizContext';

function getGrade(pct: number) {
  if (pct >= 70) return 'A';
  if (pct >= 40) return 'B';
  return 'C';
}

function getGradeEmoji(grade: string) {
  if (grade === 'A') return '🏆';
  if (grade === 'B') return '🎯';
  return '📚';
}

function getGradeTitle(grade: string) {
  if (grade === 'A') return 'Outstanding!';
  if (grade === 'B') return 'Well Done!';
  return 'Keep Going!';
}

function getGradeMsg(grade: string) {
  if (grade === 'A') return '🎉 Excellent work — you nailed it!';
  if (grade === 'B') return '👍 Good effort — keep practising!';
  return '📚 Review the material and try again!';
}

function CompletionScreen() {
  const { quizObj, answers, rightAnswer, wrongAnswer, dispatch } = useQuiz();
  const [showReview, setShowReview] = useState(false);

  const total = quizObj.length;
  const pct = Math.round((rightAnswer / total) * 100);
  const grade = getGrade(pct);

  const handleShare = () => {
    const text = `I scored ${pct}% (Grade ${grade}) on QuizMaster! 🧠`;
    if (navigator.share) {
      navigator.share({ title: 'QuizMaster Result', text });
    } else {
      navigator.clipboard.writeText(text);
    }
  };

  return (
    <>
      {/* Hero */}
      <div className="completion-hero">
        <span className="comp-trophy">{getGradeEmoji(grade)}</span>
        <h2 className="comp-title">{getGradeTitle(grade)}</h2>
        <p className="comp-subtitle">{getGradeMsg(grade)}</p>
        <span className={`comp-grade ${grade}`}>
          {pct}% Score · Grade {grade}
        </span>
      </div>

      {/* Stats */}
      <div className="comp-stats">
        <div className="stat-box">
          <span className="stat-val accent">{total}</span>
          <span className="stat-label">Questions</span>
        </div>
        <div className="stat-box">
          <span className="stat-val green">{rightAnswer}</span>
          <span className="stat-label">Correct</span>
        </div>
        <div className="stat-box">
          <span className="stat-val red">{wrongAnswer}</span>
          <span className="stat-label">Incorrect</span>
        </div>
      </div>

      {/* Answer Review */}
      <div className="review-section">
        <button
          className="review-toggle"
          onClick={() => setShowReview((v) => !v)}
        >
          <span>{showReview ? 'Hide Answers' : 'Review Answers'}</span>
          <span className={`chevron ${showReview ? 'open' : ''}`}>▾</span>
        </button>

        {showReview && (
          <div className="review-list">
            {quizObj.map((q, i) => {
              const ans = answers[i];
              const isRight = ans?.correct ?? false;
              return (
                <div className="review-item" key={q.id}>
                  <p className="review-question">
                    {i + 1}. {q.question}
                  </p>
                  <div className="review-answers">
                    {ans?.chosen ? (
                      <div className="review-ans">
                        <span className={`review-dot ${isRight ? 'right' : 'wrong'}`} />
                        <span className="review-ans-text">
                          Your answer:{' '}
                          <strong className={isRight ? 'right' : 'wrong'}>
                            {ans.chosen}
                          </strong>
                        </span>
                      </div>
                    ) : (
                      <div className="review-ans">
                        <span className="review-dot wrong" />
                        <span className="review-ans-text">No answer selected</span>
                      </div>
                    )}
                    {!isRight && (
                      <div className="review-ans">
                        <span className="review-dot right" />
                        <span className="review-ans-text">
                          Correct: <strong className="right">{q.correctAnswer}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="comp-actions">
        <button className="btn-restart" onClick={() => dispatch({ type: 'restart' })}>
          Play Again
        </button>
        <button className="btn-share" onClick={handleShare}>
          Share
        </button>
      </div>
    </>
  );
}

export default CompletionScreen;
