/*
 * Beecrowd | 1667 - HTML
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1667
 */

import * as fs from 'fs';

//variaveis
const entrada: string = fs.readFileSync(0, 'utf8');
const tokens: string[] = entrada.trim().length > 0
    ? entrada.trim().split(/\s+/)
    : [];

const saida: string[] = [];
let linha: string = "";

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
if (saida.length > 0)
    process.stdout.write(saida.join('\n') + '\n');