import React, {
  useContext,
  createContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react";

const SECS_PER_QUESTION = 30;

export interface QuizData {
  id: string;
  question: string;
  correctAnswer: string;
  options: string[];
  category: string;
}

export interface AnswerRecord {
  chosen: string | null;
  correct: boolean;
}

export type Action =
  | { type: "loading" }
  | { type: "dataReceived"; payload: QuizData[] }
  | { type: "startQuiz" }
  | { type: "optionChosen"; payload: string }
  | { type: "next" }
  | { type: "finished" }
  | { type: "updateTime" }
  | { type: "error"; payload: string }
  | { type: "restart" };

interface AppState {
  quizObj: QuizData[];
  status: "loading" | "ready" | "active" | "finished" | "error";
  index: number;
  answer: string | null;
  answers: AnswerRecord[];
  rightAnswer: number;
  wrongAnswer: number;
  remainingTime: number;
  errorMsg: string | null;
  category: string;
}

const initialState: AppState = {
  quizObj: [],
  status: "loading",
  index: 0,
  answer: null,
  answers: [],
  rightAnswer: 0,
  wrongAnswer: 0,
  remainingTime: 0,
  errorMsg: null,
  category: "General Trivia",
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "loading":
      return { ...initialState };

    case "error":
      return { ...state, status: "error", errorMsg: action.payload };

    case "dataReceived": {
      const quizObj = action.payload;
      const cats = [...new Set(quizObj.map((q) => q.category))];
      return {
        ...state,
        quizObj,
        status: "ready",
        remainingTime: quizObj.length * SECS_PER_QUESTION,
        answers: Array(quizObj.length).fill(null),
        category: cats[0] ?? "General Trivia",
      };
    }

    case "startQuiz":
      return { ...state, status: "active" };

    case "optionChosen": {
      const isCorrect =
        action.payload === state.quizObj[state.index].correctAnswer;
      const newAnswers = [...state.answers];
      newAnswers[state.index] = { chosen: action.payload, correct: isCorrect };
      return {
        ...state,
        answer: action.payload,
        answers: newAnswers,
        rightAnswer: isCorrect ? state.rightAnswer + 1 : state.rightAnswer,
        wrongAnswer: !isCorrect ? state.wrongAnswer + 1 : state.wrongAnswer,
      };
    }

    case "next": {
      // If unanswered, count as wrong
      const unanswered = state.answer === null;
      const newAnswers = [...state.answers];
      if (unanswered) {
        newAnswers[state.index] = { chosen: null, correct: false };
      }
      return {
        ...state,
        index: state.index + 1,
        answer: null,
        answers: newAnswers,
        wrongAnswer: unanswered ? state.wrongAnswer + 1 : state.wrongAnswer,
      };
    }

    case "finished": {
      const unanswered = state.answer === null;
      const newAnswers = [...state.answers];
      if (unanswered) {
        newAnswers[state.index] = { chosen: null, correct: false };
      }
      return {
        ...state,
        status: "finished",
        answers: newAnswers,
        wrongAnswer: unanswered ? state.wrongAnswer + 1 : state.wrongAnswer,
      };
    }

    case "updateTime":
      return {
        ...state,
        remainingTime: state.remainingTime - 1,
        status: state.remainingTime <= 1 ? "finished" : state.status,
      };

    case "restart":
      return {
        ...initialState,
        quizObj: state.quizObj,
        status: "ready",
        remainingTime: state.quizObj.length * SECS_PER_QUESTION,
        answers: Array(state.quizObj.length).fill(null),
        category: state.category,
      };

    default:
      throw new Error("Unknown action");
  }
}

interface IQuizContextType {
  quizObj: QuizData[];
  status: AppState["status"];
  index: number;
  answer: string | null;
  answers: AnswerRecord[];
  rightAnswer: number;
  wrongAnswer: number;
  remainingTime: number;
  errorMsg: string | null;
  category: string;
  quizHasEnded: boolean;
  dispatch: React.Dispatch<Action>;
}

const QuizContext = createContext<IQuizContextType | undefined>(undefined);

interface IQuizProviderProps {
  children: ReactNode;
}

interface IData {
  id: string;
  category: string;
  correctAnswer: string;
  incorrectAnswers: string[];
  question: { text: string };
}

function QuizProvider({ children }: IQuizProviderProps) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const quizHasEnded = state.index === state.quizObj.length - 1;

  useEffect(() => {
    async function fetchQuestions() {
      try {
        dispatch({ type: "loading" });
        const res = await fetch(
          "https://the-trivia-api.com/v2/questions?limit=10",
        );
        if (!res.ok)
          throw new Error("Could not load questions. Check your connection.");

        const data: IData[] = await res.json();
        const newData: QuizData[] = data.map((d) => ({
          id: d.id,
          question: d.question.text,
          correctAnswer: d.correctAnswer,
          options: [...d.incorrectAnswers, d.correctAnswer],
          category: d.category ?? "General",
        }));

        dispatch({ type: "dataReceived", payload: newData });
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Something went wrong.";
        dispatch({ type: "error", payload: msg });
      }
    }
    fetchQuestions();
  }, []);

  return (
    <QuizContext.Provider
      value={{
        ...state,
        quizHasEnded,
        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz(): IQuizContextType {
  const context = useContext(QuizContext);
  if (context === undefined)
    throw new Error("useQuiz must be used within a QuizProvider");
  return context;
}

export { QuizProvider, useQuiz };
