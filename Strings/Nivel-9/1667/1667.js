/*
 * Beecrowd | 1667 - HTML
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1667
 */

const fs = require('fs');

//variaveis
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
const saida = [];

let linha = "";

//desenvolvimento
for (const token of tokens) {
    if (token === "<br>") {
        saida.push(linha);
        linha = "";
    }
    else if (token === "<hr>") {
        if (linha.length > 0) {
            saida.push(linha);
            linha = "";
        }

        saida.push("-".repeat(80));
    }
    else {
        if (linha.length === 0) {
            linha = token;
        }
        else if (linha.length + 1 + token.length <= 80) {
            linha += " " + token;
        }
        else {
            saida.push(linha);
            linha = token;
        }
    }
}

if (linha.length > 0)
    saida.push(linha);

//saida
process.stdout.write(saida.join('\n') + '\n');