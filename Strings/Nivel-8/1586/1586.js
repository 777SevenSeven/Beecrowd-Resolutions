/*
 * Beecrowd | 1586 - Cabo de Guerra
 * Categoria: Strings | Nível 8 | Assunto: Busca Binária
 * Link: https://judge.beecrowd.com/pt/problems/view/1586
 */

const dados = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);

let indice = 0;
let saida = [];

// Processamento dos casos
while (indice < dados.length) {
    let n = Number(dados[indice++]);

    if (n === 0) {
        break;
    }

    let nomes = [];
    let pesos = [];

    for (let i = 0; i < n; i++) {
        let nome = dados[indice++];

        nomes.push(nome);

        let peso = 0;

        for (let j = 0; j < nome.length; j++) {
            peso += nome.charCodeAt(j);
        }

        pesos.push(peso);
    }

    // Soma dos pesos restantes
    let sufixo = Array(n + 1).fill(0);

    for (let i = n - 1; i >= 0; i--) {
        sufixo[i] = sufixo[i + 1] + pesos[i];
    }

    // Divisão inicial: estudante 0
    let time_a = pesos[0];
    let time_b = 0;
    let soma_a = pesos[0];

    for (let i = 1; i < n; i++) {
        time_b += i * pesos[i];
    }

    let resposta = null;

    // Procura o estudante que equilibra os times
    for (let i = 0; i < n; i++) {
        if (time_a === time_b) {
            resposta = nomes[i];
            break;
        }

        if (i + 1 < n) {
            time_a += soma_a + pesos[i + 1];
            soma_a += pesos[i + 1];
            time_b -= sufixo[i + 1];
        }
    }

    if (resposta === null) {
        resposta = "Impossibilidade de empate.";
    }

    saida.push(resposta);
}

// Saída
process.stdout.write(saida.join("\n") + "\n");