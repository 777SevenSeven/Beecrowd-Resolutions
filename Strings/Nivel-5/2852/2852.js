/*
 * Beecrowd | 2852 - Troca de Mensagens
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2852
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const chave = linhas[0].trim();
const N = Number(linhas[1]);

const vogais = new Set(["a", "e", "i", "o", "u"]);
const tamanhoChave = chave.length;

const respostas = [];

for (let i = 0; i < N; i++) {
    const mensagem = linhas[i + 2];

    const resultado = [];
    let indiceChave = 0;

    const palavras = mensagem.split(" ");

    for (const palavra of palavras) {
        if (palavra === "") {
            resultado.push("");
            continue;
        }

        if (vogais.has(palavra[0])) {
            resultado.push(palavra);
            continue;
        }

        const criptografada = [];

        for (const caractere of palavra) {
            const deslocamento =
                chave.charCodeAt(indiceChave % tamanhoChave) -
                "a".charCodeAt(0);

            const codigo =
                (caractere.charCodeAt(0) - "a".charCodeAt(0) +
                deslocamento) % 26 + "a".charCodeAt(0);

            criptografada.push(String.fromCharCode(codigo));

            indiceChave++;
        }

        resultado.push(criptografada.join(""));
    }

    respostas.push(resultado.join(" "));
}

console.log(respostas.join("\n"));