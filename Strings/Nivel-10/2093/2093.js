/*
 * Beecrowd | 2093 - Fuja para Escapar
 * Categoria: Strings | Nível 10 | Assunto: Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/2093
 */

const fs = require('fs');

//entrada
const s = fs.readFileSync(0, 'utf8').trim();
const n = s.length;

//variaveis
let resposta = 1;

//desenvolvimento
for (let k = 1; k <= n; k++) {
    const quantidade = 2 ** k;
    const janelas = n - k + 1;

    if (quantidade > janelas) {
        resposta = k;
        break;
    }

    const mascara = quantidade - 1;
    const vistos = new Uint8Array(quantidade);

    let distintos = 0;
    let valor = 0;

    for (let i = 0; i < n; i++) {
        const caractere = s.charCodeAt(i) - 48;

        valor = ((valor * 2) | caractere) & mascara;

        if (i >= k - 1 && vistos[valor] === 0) {
            vistos[valor] = 1;
            distintos++;

            if (distintos === quantidade)
                break;
        }
    }

    if (distintos < quantidade) {
        resposta = k;
        break;
    }
}

//saida
console.log(resposta);