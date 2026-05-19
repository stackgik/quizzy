import { useEffect, useState } from 'react';
import { useQuiz } from '../contexts/QuizContext';
import QuizOption from './QuizOption';
import Timer from './Timer';

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function ActiveQuiz() {
  const { quizObj, index, answer, answers, rightAnswer, wrongAnswer, quizHasEnded, dispatch } = useQuiz();
  const question = quizObj[index];
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  useEffect(() => {
    if (question?.options) {
      setShuffledOptions(shuffleArray([...question.options]));
    }
  }, [index, question]);

  const progress = (index / quizObj.length) * 100;

  const dots = quizObj.map((_, i) => {
    let cls = 'dot';
    if (answers[i]) cls += answers[i].correct ? ' done-right' : ' done-wrong';
    else if (i === index) cls += ' current';
    return <span key={i} className={cls} />;
  });

  return (
    <>
      {/* Progress bar + counter */}
      <div className="quiz-top">
        <div className="progress-header">
          <span className="q-counter">
            <span>{index + 1}</span> / {quizObj.length}
          </span>
          <Timer />
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Live score chips */}
      <div className="score-row">
        <span className="score-chip right">✓ {rightAnswer} correct</span>
        <span className="score-chip wrong">✗ {wrongAnswer} wrong</span>
      </div>

      {/* Step dots */}
      <div className="step-dots">{dots}</div>

      {/* Question */}
      <p className="question-text">{question.question}</p>

      {/* Options */}
      <div className="options-list">
        {shuffledOptions.map((option, i) => (
          <QuizOption key={option} option={option} index={i} />
        ))}
      </div>

      {/* Actions */}
      <div className="quiz-actions">
        {answer === null && <span className="answer-hint">Select an answer to continue</span>}
        {!quizHasEnded ? (
          <button
            className="btn-next"
            onClick={() => dispatch({ type: 'next' })}
            disabled={answer === null}
          >
            Next →
          </button>
        ) : (
          <button
            className="btn-next btn-finish"
            onClick={() => dispatch({ type: 'finished' })}
            disabled={answer === null}
          >
            Finish Quiz ✦
          </button>
        )}
      </div>
    </>
  );
}

export default ActiveQuiz;
