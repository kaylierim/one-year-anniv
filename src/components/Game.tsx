import { useReducer } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Home from "./Home";
import { order, QUESTIONS, type Action, type GameState } from "../data";
import Letter from "./Letter";
import QuestionBoard from "./QuestionBoard";
import CollectionTray from "./CollectionTray";
import CardReveal from "./CardReveal";
import Yay from "./Yay";

const initialState: GameState = {
  phase: "cover",
  difficulty: "Easy",
  solved: [],
  collected: [],
  justCollected: null,
  cheer: null,
};

export default function Game() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const reveal = state.justCollected;

  function reducer(state: GameState, action: Action): GameState {
    switch (action.type) {
      case "START":
        return { ...state, phase: "playing" };

      case "SOLVE": {
        const { question } = action;
        if (state.solved.includes(question.id)) return state;

        const solved = [...state.solved, question.id];
        const collected = question.card
          ? [...state.collected, question.card]
          : state.collected;
        const justCollected = question.card ?? null;

        const pool = QUESTIONS[state.difficulty];
        const done = solved.length === pool.length;

        if (!done) return { ...state, solved, collected, justCollected };

        return {
          ...state,
          solved,
          collected,
          justCollected,
          cheer: state.difficulty,
        };
      }
      case "CLEAR_REVEAL":
        return { ...state, justCollected: null };

      case "ADVANCE": {
        const next = order.indexOf(state.difficulty) + 1;
        if (next < order.length) {
          return { ...state, difficulty: order[next], solved: [], cheer: null };
        }
        return { ...state, phase: "victory", cheer: null };
      }

      default:
        return state;
    }
  }

  return (
    <div className="pt-20 pb-8 px-6 min-h-screen">
      <AnimatePresence mode="wait">
        {state.phase === "cover" && (
          <Home key="cover" onStart={() => dispatch({ type: "START" })} />
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          {state.phase === "playing" && (
            <QuestionBoard
              key={state.difficulty}
              difficulty={state.difficulty}
              questions={QUESTIONS[state.difficulty]}
              solved={state.solved}
              onSolve={(q) => dispatch({ type: "SOLVE", question: q })}
            />
          )}
        </motion.div>
        {state.phase === "victory" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Letter key="victory" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {reveal && (
          <CardReveal
            key={reveal.id}
            card={reveal}
            onDone={() => dispatch({ type: "CLEAR_REVEAL" })}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {state.cheer && !reveal && (
          <Yay
            key="cheer"
            difficulty={state.cheer}
            onDone={() => dispatch({ type: "ADVANCE" })}
          />
        )}
      </AnimatePresence>

      <CollectionTray cards={state.collected} />
    </div>
  );
}
