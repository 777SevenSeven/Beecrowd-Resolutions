/*
 * Beecrowd | 2509 - Editor Latex
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2509
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

function validar(expressao) {
    const n = expressao.length;
    let pos = 0;

    function consumir(texto) {
        if (expressao.startsWith(texto, pos)) {
            pos += texto.length;
            return true;
        }

        return false;
    }

    function abrirChave() {
        return consumir("{");
    }

    function fecharChave() {
        return consumir("}");
    }

    function lerNo() {
        if (!consumir("\\Tcircle")) {
            return false;
        }

        if (!abrirChave()) {
            return false;
        }

        if (pos >= n || !(expressao[pos] >= "A" && expressao[pos] <= "Z")) {
            return false;
        }

        pos++;

        return fecharChave();
    }

    function lerFilho() {
        if (expressao.startsWith("\\pstree", pos)) {
            return lerArvore();
        }

        return lerNo();
    }

    function lerArvore() {
        if (!consumir("\\pstree")) {
            return false;
        }

        // Primeiro argumento: exatamente um nó raiz.
        if (!abrirChave()) {
            return false;
        }

        if (!lerNo()) {
            return false;
        }

        if (!fecharChave()) {
            return false;
        }

        // Segundo argumento: exatamente dois filhos.
        if (!abrirChave()) {
            return false;
        }

        if (!lerFilho()) {
            return false;
        }

        if (!lerFilho()) {
            return false;
        }

        if (!fecharChave()) {
            return false;
        }

        return true;
    }

    if (!lerArvore()) {
        return false;
    }

    return pos === n;
}

// Entrada e saída
const respostas = [];

for (const linha of linhas) {
    if (linha === "") continue;

    respostas.push(validar(linha) ? "SIM" : "NAO");
}

console.log(respostas.join("\n"));