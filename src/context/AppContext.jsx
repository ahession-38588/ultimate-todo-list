import { createContext, useState } from "react";

// Create context
export const AppContext = createContext();

// Create provider
export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null); // login info
  const [tutorialComplete, setTutorialComplete] = useState(false);
  const [seasons, setSeasons] = useState({
    spring: { start: "", end: "" },
    summer: { start: "", end: "" },
    autumn: { start: "", end: "" },
    winter: { start: "", end: "" },
  });
  const [background, setBackground] = useState("default");
  const [todos, setTodos] = useState([]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        tutorialComplete,
        setTutorialComplete,
        seasons,
        setSeasons,
        background,
        setBackground,
        todos,
        setTodos,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
