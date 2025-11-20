/**
 * Arquivo JavaScript de Teste
 * Objetivo: Testar a colorização de funções, variáveis, objetos,
 * palavras-chave (async, await, try/catch) e comentários JSDoc.
 */

// Variáveis de diferentes tipos e escopos
const API_URL = "https://api.example.com/data";
let counter = 0;
var isProcessing = false;
const MAX_ATTEMPTS = 5;

// Definição de objeto complexo
const config = {
  theme: "dracula",
  version: 1.0,
  options: {
    logging: true,
    timeout: 2000,
  },
  // Exemplo de array de strings
  validModes: ["read", "write", "execute"],
};

/**
 * Função assíncrona para buscar dados de uma API.
 * @param {string} endpoint O caminho da API.
 * @returns {Promise<Object[]>} Uma promessa que resolve para um array de objetos.
 */
async function fetchData(endpoint) {
  isProcessing = true;
  console.log(`Buscando dados em: ${endpoint}`);

  // Loop simples (for...of)
  for (const mode of config.validModes) {
    if (mode === "read") {
      console.log("Permissão de leitura verificada.");
      break;
    }
  }

  try {
    // Uso de `await` e `fetch`
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${Math.random()}`,
      },
    });

    if (!response.ok) {
      // Lançamento de erro
      throw new Error(`Erro de rede: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erro durante a busca de dados:", error.message);
    return []; // Retorna array vazio em caso de erro
  } finally {
    isProcessing = false;
  }
}

// Função de ordem superior que retorna outra função (closure)
const createCounter = (initialValue = 0) => {
  let count = initialValue;

  return function increment() {
    count++;
    // Template literal / Template string
    console.log(`O contador é agora: ${count}`);
    return count;
  };
};

// Uso da função de ordem superior
const myCounter = createCounter(10);
myCounter(); // 11
myCounter(); // 12

// Manipulação de array (map, filter, reduce)
const numbers = [10, 25, 33, 40, 55, 60, 75, 80, 99];

const doubledOdds = numbers
  .filter((num) => num % 2 !== 0) // Filtra ímpares
  .map((num) => num * 2) // Dobra o valor
  .reduce((acc, curr) => acc + curr, 0); // Soma os resultados

console.log("Soma dos Ímpares Dobrados:", doubledOdds);

// Exemplo de uso da função assíncrona
async function init() {
  const data = await fetchData(API_URL);
  if (data.length > 0) {
    console.log("Dados recebidos com sucesso.");
  } else {
    console.log("Nenhum dado recebido.");
  }
}

// Chamada da função principal
init();
