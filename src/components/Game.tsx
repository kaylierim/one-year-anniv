import { useReducer } from "react";
import { AnimatePresence } from "framer-motion";
import Home from "./Home";
import { order, QUESTIONS, type Action, type GameState } from "../data";
import Letter from "./Letter";
import QuestionBoard from "./QuestionBoard";
import CollectionTray from "./CollectionTray";

const initialState: GameState = {
  phase: "cover",
  difficulty: "Easy",
  solved: [],
  collected: [],
};

export default function Game() {
  const [state, dispatch] = useReducer(reducer, initialState);

  function reducer(state: GameState, action: Action): GameState {
    switch (action.type) {
      case "START":
        return { ...state, phase: "playing" };

      case "SOLVE": {
        const { question } = action;
        if (state.solved.includes(question.id)) return state; // ignore double-answers

        const solved = [...state.solved, question.id];
        const collected = question.card
          ? [...state.collected, question.card]
          : state.collected;

        const pool = QUESTIONS[state.difficulty];
        const roundComplete = solved.length === pool.length;

        if (!roundComplete) {
          return { ...state, solved, collected }; // stay in this difficulty
        }

        const next = order.indexOf(state.difficulty) + 1;
        if (next < order.length) {
          // straight into the next difficulty — no transition screen
          return { ...state, collected, difficulty: order[next], solved: [] };
        }

        return { ...state, collected, phase: "victory" }; // that was the boss → letter
      }

      default:
        return state;
    }
  }

  return (
    <div className="p-10">
      <AnimatePresence mode="wait">
        {state.phase === "cover" && (
          <Home key="cover" onStart={() => dispatch({ type: "START" })} />
        )}

        {state.phase === "playing" && (
          <QuestionBoard
            key={state.difficulty}
            difficulty={state.difficulty}
            questions={QUESTIONS[state.difficulty]}
            solved={state.solved}
            onSolve={(q) => dispatch({ type: "SOLVE", question: q })}
          />
        )}

        {state.phase === "victory" && <Letter key="victory" />}
      </AnimatePresence>

      <CollectionTray cards={state.collected} />
    </div>
  );
}
