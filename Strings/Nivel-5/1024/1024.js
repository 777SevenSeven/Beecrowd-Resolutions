/*
 * Beecrowd | 1024 - Criptografia
 * Categoria: Strings | Nível 5 | Assunto: Manipulação String
 * Link: https://judge.beecrowd.com/pt/problems/view/1024
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const n = Number(linhas[0]);
const respostas = [];

for (let caso = 1; caso <= n; caso++) {
    const texto = linhas[caso];
    let resultado = [];

    // Primeira passada: desloca letras ASCII 3 posições
    for (let i = 0; i < texto.length; i++) {
        let codigo = texto.charCodeAt(i);

        const ehMaiuscula = codigo >= 65 && codigo <= 90;
        const ehMinuscula = codigo >= 97 && codigo <= 122;

        if (ehMaiuscula || ehMinuscula) {
            codigo += 3;
        }

        resultado.push(String.fromCharCode(codigo));
    }

    // Segunda passada: inverte a ordem dos caracteres
    resultado.reverse();

    // Terceira passada: desloca a metade em diante 1 posição para trás
    const metade = Math.floor(resultado.length / 2);

    for (let i = metade; i < resultado.length; i++) {
        const codigo = resultado[i].charCodeAt(0);
        resultado[i] = String.fromCharCode(codigo - 1);
    }

    respostas.push(resultado.join(""));
}

console.log(respostas.join("\n"));