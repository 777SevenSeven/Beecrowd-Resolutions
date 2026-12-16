/*
 * Beecrowd | 1726 - Amigos
 * Categoria: Strings | Nível 7 | Assunto: Parsing
 * Link: https://judge.beecrowd.com/pt/problems/view/1726
 */

const fs = require("fs");

const entrada = fs.readFileSync(0, "utf8").split(/\r?\n/);
const saida = [];

function avaliar(expressao) {
    let i = 0;
    const n = expressao.length;

    function fator() {
        if (expressao[i] === "(") {
            i++;
            const resultado = expressaoExpr();
            i++;
            return resultado;
        }

        i++;
        const conjunto = new Set();

        while (expressao[i] !== "}") {
            conjunto.add(expressao[i]);
            i++;
        }

        i++;
        return conjunto;
    }

    function termo() {
        const resultado = fator();

        while (i < n && expressao[i] === "*") {
            i++;

            const proximo = fator();

            for (const elemento of resultado) {
                if (!proximo.has(elemento)) {
                    resultado.delete(elemento);
                }
            }
        }

        return resultado;
    }

    function expressaoExpr() {
        const resultado = termo();

        while (i < n && expressao[i] !== ")") {
            const operador = expressao[i];
            i++;

            const proximo = termo();

            if (operador === "+") {
                for (const elemento of proximo) {
                    resultado.add(elemento);
                }
            } else {
                for (const elemento of proximo) {
                    resultado.delete(elemento);
                }
            }
        }

        return resultado;
    }

    const resultado = expressaoExpr();

    return "{" + [...resultado].sort().join("") + "}";
}

for (const linha of entrada) {
    const expressao = linha.trim();

    if (expressao !== "") {
        saida.push(avaliar(expressao));
    }
}

process.stdout.write(saida.join("\n") + "\n");