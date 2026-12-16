/*
 * Beecrowd | 2253 - Validador de Senhas
 * Categoria: Strings | Nível 5 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/2253
 */

const fs = require("fs");
const linhas = fs.readFileSync(0, "utf8").split(/\r?\n/);

const respostas = [];

for (const senha of linhas) {
    // Ignora apenas linhas inexistentes após o fim da entrada
    if (senha === "" && respostas.length === 0) continue;

    // Verifica o tamanho
    const tamanhoValido = senha.length >= 6 && senha.length <= 32;

    let temMaiuscula = false;
    let temMinuscula = false;
    let temNumero = false;
    let caracteresValidos = true;

    for (const c of senha) {
        if (c >= "A" && c <= "Z") {
            temMaiuscula = true;
        } else if (c >= "a" && c <= "z") {
            temMinuscula = true;
        } else if (c >= "0" && c <= "9") {
            temNumero = true;
        } else {
            caracteresValidos = false;
        }
    }

    if (
        tamanhoValido &&
        temMaiuscula &&
        temMinuscula &&
        temNumero &&
        caracteresValidos
    ) {
        respostas.push("Senha valida.");
    } else {
        respostas.push("Senha invalida.");
    }
}

if (respostas.length > 0) {
    console.log(respostas.join("\n"));
}