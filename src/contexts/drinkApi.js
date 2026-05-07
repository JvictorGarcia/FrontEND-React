import axios from "axios";

const API_URL = "https://www.thecocktaildb.com/api/json/v1/1";

export async function buscarDrinksPorNome(nome) {
  const resposta = await axios.get(`${API_URL}/search.php`, {
    params: {
      s: nome,
    },
  });

  return resposta.data.drinks || [];
}