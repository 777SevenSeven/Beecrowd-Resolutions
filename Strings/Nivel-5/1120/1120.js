/*
 * Beecrowd | 1120 - Revisão de Contrato
 * Categoria: Strings | Nível 5 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1120
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const respostas = [];

for (const linha of linhas) {
    if (linha.trim() === "") continue;

    const [D, N] = linha.split(/\s+/);

    if (D === "0" && N === "0") {
        break;
    }

    // Remove todas as ocorrências de D
    let resultado = N.split(D).join("");

    // Remove os zeros à esquerda
    resultado = resultado.replace(/^0+/, "");

    // Se estiver vazio, o resultado é zero
    if (resultado === "") {
        resultado = "0";
    }

    respostas.push(resultado);
}

console.log(respostas.join("\n"));