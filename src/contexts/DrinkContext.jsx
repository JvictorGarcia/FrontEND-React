import { createContext, useContext, useState } from "react";

const DrinkContext = createContext(); // Cria o contexto que será usado para compartilhar dados entre componentes

//centralizar os dados principais

export function DrinkProvider({ children }) {
  const [drinks, setDrinks] = useState([]); // Estado que guarda a lista de drinks retornada pela API
  const [loading, setLoading] = useState(false); // Estado que controla se a aplicação está carregando dados
  const [erro, setErro] = useState(""); // Estado que guarda mensagens de erro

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