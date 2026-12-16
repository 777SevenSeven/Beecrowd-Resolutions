/*
 * Beecrowd | 2549 - Nomes de Usuários
 * Categoria: Strings | Nível 9 | Assunto: Manipulação de strings
 * Link: https://judge.beecrowd.com/pt/problems/view/2549
 */

const entrada = require("fs").readFileSync(0, "utf8").trim().split(/\r?\n/);

let indice = 0;
let saida = [];

while (indice < entrada.length) {
    let [n, ano] = entrada[indice++].trim().split(/\s+/).map(Number);

    let usuarios = new Set();
    let fora_padrao = 0;

    for (let i = 0; i < n; i++) {
        let nome = entrada[indice++].trim().split(/\s+/);

        let usuario = nome.map(palavra => palavra[0]).join("") + ano;

        if (usuarios.has(usuario)) {
            fora_padrao++;
        } else {
            usuarios.add(usuario);
        }
    }

    saida.push(String(fora_padrao));
}

// Saída
console.log(saida.join("\n"));