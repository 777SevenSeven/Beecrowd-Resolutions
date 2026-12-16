/*
 * Beecrowd | 1898 - Soma de Propina
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1898
 */

const entrada = require("fs").readFileSync(0, "utf8").split(/\r?\n/);

let primeiro = entrada[0] || "";
let segundo = entrada[1] || "";

// Desenvolvimento
function limpar(texto) {
    return [...texto].filter(c =>
        (c >= "0" && c <= "9") || c === "."
    ).join("");
}

let valor1 = limpar(primeiro);
let valor2 = limpar(segundo);

let cpf = [...valor1]
    .filter(c => c >= "0" && c <= "9")
    .slice(0, 11)
    .join("");

let restante = [];
let digitos_cpf = 0;

for (let c of valor1) {
    if (c >= "0" && c <= "9") {
        if (digitos_cpf < 11) {
            digitos_cpf++;
        } else {
            restante.push(c);
        }
    } else {
        restante.push(c);
    }
}

valor1 = restante.join("");

function para_centavos(valor) {
    let inteiro, decimal;

    if (valor.includes(".")) {
        [inteiro, decimal] = valor.split(".", 2);
        decimal = (decimal + "00").slice(0, 2);
    } else {
        inteiro = valor;
        decimal = "00";
    }

    inteiro = inteiro || "0";

    return parseInt(inteiro) * 100 + parseInt(decimal);
}

let total = para_centavos(valor1) + para_centavos(valor2);

let reais = Math.floor(total / 100);
let centavos = total % 100;

// Saída
console.log("cpf", cpf);
console.log(`${reais}.${String(centavos).padStart(2, "0")}`);