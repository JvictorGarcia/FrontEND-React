import { createContext, useContext, useState } from "react";

const DrinkContext = createContext();

export function DrinkProvider({ children }) {
  const [drinks, setDrinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");

  return (
    <DrinkContext.Provider
      value={{
        drinks,
        setDrinks,
        loading,
        setLoading,
        erro,
        setErro,
      }}
    >
      {children}
    </DrinkContext.Provider>
  );
}

export function useDrink() {
  return useContext(DrinkContext);
}