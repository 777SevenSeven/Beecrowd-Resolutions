/*
 * Beecrowd | 2097 - Nome para Número
 * Categoria: Strings | Nível 7 | Assunto: Matemática
 * Link: https://judge.beecrowd.com/pt/problems/view/2097
 */

const fs = require("fs");

const valores = {
    "zero": 0,
    "um": 1,
    "uma": 1,
    "dois": 2,
    "duas": 2,
    "tres": 3,
    "quatro": 4,
    "cinco": 5,
    "seis": 6,
    "sete": 7,
    "oito": 8,
    "nove": 9,
    "dez": 10,
    "onze": 11,
    "doze": 12,
    "treze": 13,
    "quatorze": 14,
    "catorze": 14,
    "quinze": 15,
    "dezesseis": 16,
    "dezessete": 17,
    "dezoito": 18,
    "dezenove": 19,
    "vinte": 20,
    "trinta": 30,
    "quarenta": 40,
    "cinquenta": 50,
    "sessenta": 60,
    "setenta": 70,
    "oitenta": 80,
    "noventa": 90,
    "cem": 100,
    "cento": 100,
    "duzentos": 200,
    "trezentos": 300,
    "quatrocentos": 400,
    "quinhentos": 500,
    "seiscentos": 600,
    "setecentos": 700,
    "oitocentos": 800,
    "novecentos": 900
};

const escalas = {
    "mil": 1000,
    "milhao": 10 ** 6,
    "milhoes": 10 ** 6,
    "bilhao": 10 ** 9,
    "bilhoes": 10 ** 9,
    "trilhao": 10 ** 12,
    "trilhoes": 10 ** 12
};

function converter(nome) {
    let total = 0;
    let grupo = 0;

    for (const palavra of nome.split(/\s+/)) {
        if (palavra === "e") {
            continue;
        }

        if (Object.prototype.hasOwnProperty.call(valores, palavra)) {
            grupo += valores[palavra];
        } else if (Object.prototype.hasOwnProperty.call(escalas, palavra)) {
            const escala = escalas[palavra];

            if (palavra === "mil" && grupo === 0) {
                grupo = 1;
            }

            total += grupo * escala;
            grupo = 0;
        }
    }

    return total + grupo;
}

const entrada = fs.readFileSync(0, "utf8");
const linhas = entrada.split(/\r?\n/);
const saida = [];

for (const linha of linhas) {
    const texto = linha.trim().toLowerCase();

    if (texto) {
        saida.push(String(converter(texto)));
    }
}

process.stdout.write(saida.join("\n") + (saida.length > 0 ? "\n" : ""));