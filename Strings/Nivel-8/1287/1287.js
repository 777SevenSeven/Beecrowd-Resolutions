/*
 * Beecrowd | 1287 - Processador Amigável de Inteiros
 * Categoria: Strings | Nível 8 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1287
 */

const entrada = require("fs").readFileSync(0, "utf8").split(/\r?\n/);

let saida = [];

// Remove somente a última linha vazia causada pela quebra final
if (entrada[entrada.length - 1] === "") {
    entrada.pop();
}

for (let linha of entrada) {
    let numero = [];
    let valido = true;

    for (let caractere of linha) {
        if (caractere === "O" || caractere === "o") {
            numero.push("0");
        } else if (caractere === "l") {
            numero.push("1");
        } else if (caractere === " " || caractere === ",") {
            continue;
        } else if (caractere >= "0" && caractere <= "9") {
            numero.push(caractere);
        } else {
            valido = false;
            break;
        }
    }

    if (!valido || numero.length === 0) {
        saida.push("error");
        continue;
    }

    let valor = BigInt(numero.join(""));

    if (valor > 2147483647n) {
        saida.push("error");
    } else {
        saida.push(valor.toString());
    }
}

process.stdout.write(saida.join("\n") + (saida.length ? "\n" : ""));