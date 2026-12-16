/*
 * Beecrowd | 2728 - Grace Hopper, a Vovó do Cobol
 * Categoria: Strings | Nível 6 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/2728
 */

const fs = require("fs");

// ENTRADA
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const saida = [];

for (const linha of linhas) {
    if (linha === "" && linhas[linhas.length - 1] === linha) {
        continue;
    }

    const palavras = linha.trim().split("-");

    // DESENVOLVIMENTO
    const codigo = "COBOL";
    let correto = true;

    if (palavras.length !== 5) {
        correto = false;
    } else {
        for (let i = 0; i < palavras.length; i++) {
            const palavra = palavras[i].toUpperCase();
            const letra = codigo[i];

            if (palavra[0] !== letra && palavra[palavra.length - 1] !== letra) {
                correto = false;
                break;
            }
        }
    }

    // SAÍDA
    saida.push(correto ? "GRACE HOPPER" : "BUG");
}

process.stdout.write(saida.join("\n") + (saida.length > 0 ? "\n" : ""));