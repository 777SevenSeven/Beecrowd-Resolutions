/*
 * Beecrowd | 2093 - Fuja para Escapar
 * Categoria: Strings | Nível 10 | Assunto: Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/2093
 */

import * as fs from 'fs';

//entrada
const s: string = fs.readFileSync(0, 'utf8').trim();
const n: number = s.length;

//variaveis
let resposta: number = 1;

//desenvolvimento
for (let k: number = 1; k <= n; k++) {
    const quantidade: number = 2 ** k;
    const janelas: number = n - k + 1;

    if (quantidade > janelas) {
        resposta = k;
        break;
    }

    const mascara: number = quantidade - 1;
    const vistos: Uint8Array = new Uint8Array(quantidade);

    let distintos: number = 0;
    let valor: number = 0;

    for (let i: number = 0; i < n; i++) {
        const caractere: number = s.charCodeAt(i) - 48;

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