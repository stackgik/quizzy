import { useQuiz } from '../contexts/QuizContext';

const LETTERS = ['A', 'B', 'C', 'D'];

interface IQuizOptionProps {
  option: string;
  index: number;
}

function QuizOption({ option, index }: IQuizOptionProps) {
  const { dispatch, answer, quizObj, index: qIndex } = useQuiz();
  const question = quizObj[qIndex];
  const hasAnswered = answer !== null;
  const isCorrect = option === question.correctAnswer;
  const isChosen = option === answer;

  let className = 'quiz-option';
  if (hasAnswered) {
    if (isChosen && isCorrect) className += ' correct-answer';
    else if (isChosen && !isCorrect) className += ' wrong-answer';
    else if (!isChosen && isCorrect) className += ' reveal-correct';
  }

  const indicator = hasAnswered ? (
    <svg className="option-indicator" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      {isCorrect ? (
        <>
          <circle cx="10" cy="10" r="9" fill="rgba(126,240,138,0.2)" stroke="var(--green)" strokeWidth="1.5" />
          <path d="M6.5 10l2.5 2.5 4.5-5" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : isChosen ? (
        <>
          <circle cx="10" cy="10" r="9" fill="rgba(240,96,96,0.2)" stroke="var(--red)" strokeWidth="1.5" />
          <path d="M7 7l6 6M13 7l-6 6" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <circle cx="10" cy="10" r="9" fill="none" stroke="var(--border2)" strokeWidth="1.5" />
      )}
    </svg>
  ) : (
    <svg className="option-indicator" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill="none" stroke="var(--border2)" strokeWidth="1.5" />
    </svg>
  );

  return (
    <button
      className={className}
      onClick={() => dispatch({ type: 'optionChosen', payload: option })}
      disabled={hasAnswered}
    >
      <span className="option-letter">{LETTERS[index]}</span>
      <span className="option-text">{option}</span>
      {indicator}
    </button>
  );
}

export default QuizOption;
