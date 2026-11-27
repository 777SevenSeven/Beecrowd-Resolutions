/*
 * Beecrowd | 3358 - Sobrenome Não é Fácil
 * Categoria: Strings | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3358
 */

const fs = require('fs');
const entrada = fs.readFileSync(0, 'utf8').trim().split(/\s+/);

const N = Number(entrada[0]);
const saida = [];

const vogais = 'aeiouAEIOU';

// ENTRADA
for (let i = 1; i <= N; i++) {
    const sobrenome = entrada[i];

    // DESENVOLVIMENTO
    let consoantes = 0;
    let dificil = false;

    for (let j = 0; j < sobrenome.length; j++) {
        if (!vogais.includes(sobrenome[j])) {
            consoantes++;

            if (consoantes >= 3) {
                dificil = true;
                break;
            }
        } else {
            consoantes = 0;
        }
    }

    // SAÍDA
    if (dificil) {
        saida.push(sobrenome + ' nao eh facil');
    } else {
        saida.push(sobrenome + ' eh facil');
    }
}

console.log(saida.join('\n'));