import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Tutorial from "./pages/Tutorial";
import SeasonSelector from "./pages/SeasonSelector";
import BackgroundPicker from "./pages/BackgroundPicker";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/tutorial" element={<Tutorial />} />
      <Route path="/seasons" element={<SeasonSelector />} />
      <Route path="/background" element={<BackgroundPicker />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
