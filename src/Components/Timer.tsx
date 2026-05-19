import { useEffect } from 'react';
import { useQuiz } from '../contexts/QuizContext';

function Timer() {
  const { remainingTime, dispatch } = useQuiz();

  const mins = Math.floor(remainingTime / 60);
  const secs = String(remainingTime % 60).padStart(2, '0');

  const timerClass =
    remainingTime <= 30
      ? 'timer-pill danger'
      : remainingTime <= 90
      ? 'timer-pill warn'
      : 'timer-pill';

  useEffect(() => {
    const id = setInterval(() => dispatch({ type: 'updateTime' }), 1000);
    return () => clearInterval(id);
  }, [dispatch]);

  return (
    <div className={timerClass}>
      <span className="timer-dot" />
      <span>{mins}:{secs}</span>
    </div>
  );
}

export default Timer;
