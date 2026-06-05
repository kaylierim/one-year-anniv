import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Start from "./components/Start";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/start" element={<Start />} />
      </Routes>
    </div>
  );
}

export default App;
