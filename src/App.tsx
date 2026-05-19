import './index.css';
import QuizApp from './Components/QuizApp';
import { QuizProvider } from './contexts/QuizContext';

function App() {
  return (
    <QuizProvider>
      <QuizApp />
    </QuizProvider>
  );
}

export default App;
