/*
 * Beecrowd | 1846 - Numero Para Nome
 * Categoria: Strings | Nível 8 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1846
 */

const fs = require("fs");
const entrada = fs.readFileSync(0, "utf8").trim().split(/\r?\n/);

const unidades = [
    "zero", "um", "dois", "tres", "quatro",
    "cinco", "seis", "sete", "oito", "nove"
];

const especiais = {
    10: "dez",
    11: "onze",
    12: "doze",
    13: "treze",
    14: "quatorze",
    15: "quinze",
    16: "dezesseis",
    17: "dezessete",
    18: "dezoito",
    19: "dezenove"
};

const dezenas = [
    "", "", "vinte", "trinta", "quarenta",
    "cinquenta", "sessenta", "setenta",
    "oitenta", "noventa"
];

const centenas = [
    "", "cento", "duzentos", "trezentos",
    "quatrocentos", "quinhentos", "seiscentos",
    "setecentos", "oitocentos", "novecentos"
];

function escrever_grupo(n) {
    if (n === 0) {
        return "";
    }

    if (n === 100) {
        return "cem";
    }

    let partes = [];

    if (n >= 100) {
        partes.push(centenas[Math.floor(n / 100)]);
        n %= 100;
    }

    if (n >= 20) {
        partes.push(dezenas[Math.floor(n / 10)]);
        n %= 10;

    } else if (n >= 10) {
        partes.push(especiais[n]);
        n = 0;
    }

    if (n > 0) {
        partes.push(unidades[n]);
    }

    return partes.join(" e ");
}

function escrever_numero(n) {
    if (n === 0) {
        return "zero";
    }

    if (n < 1000) {
        return escrever_grupo(n);
    }

    let milhares = Math.floor(n / 1000);
    let resto = n % 1000;

    let resultado;

    if (milhares === 1) {
        resultado = "mil";
    } else {
        resultado = escrever_grupo(milhares) + " mil";
    }

    if (resto === 0) {
        return resultado;
    }

    if (resto < 100 || resto % 100 === 0) {
        resultado += " e " + escrever_grupo(resto);
    } else {
        resultado += " " + escrever_grupo(resto);
    }

    return resultado;
}

// Saída
let saida = [];

for (let linha of entrada) {
    if (linha.trim() === "") continue;

    let n = Number(linha);
    saida.push(escrever_numero(n));
}

process.stdout.write(saida.join("\n") + "\n");