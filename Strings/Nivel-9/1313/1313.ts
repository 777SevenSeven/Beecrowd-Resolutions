/*
 * Beecrowd | 1313 - Dicionário Portuñol
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1313
 */

import * as fs from 'fs';

//entrada
const entrada: string[] = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let pos: number = 0;

//variaveis
const saida: string[] = [];

//desenvolvimento
while (pos < entrada.length) {
    const p: number = Number(entrada[pos++]);
    const s: number = Number(entrada[pos++]);

    if (p === 0 && s === 0)
        break;

    const triePrefixos: Int32Array[] = [new Int32Array(26)];
    const trieSufixos: Int32Array[] = [new Int32Array(26)];

    const inicio: Float64Array = new Float64Array(26);

    // Trie de prefixos
    for (let i: number = 0; i < p; i++) {
        const palavra: string = entrada[pos++];
        let no: number = 0;

        for (let j: number = 0; j < palavra.length; j++) {
            const c: number = palavra.charCodeAt(j) - 97;

            if (triePrefixos[no][c] === 0) {
                triePrefixos[no][c] = triePrefixos.length;
                triePrefixos.push(new Int32Array(26));
            }

            no = triePrefixos[no][c];
        }
    }

    // Trie de sufixos
    for (let i: number = 0; i < s; i++) {
        const palavra: string = entrada[pos++];
        let no: number = 0;
        let profundidade: number = 0;

        for (let j: number = palavra.length - 1; j >= 0; j--) {
            const c: number = palavra.charCodeAt(j) - 97;

            if (trieSufixos[no][c] === 0) {
                trieSufixos[no][c] = trieSufixos.length;
                trieSufixos.push(new Int32Array(26));

                profundidade++;

                if (profundidade >= 2)
                    inicio[c]++;
            } else {
                no = trieSufixos[no][c];
                profundidade++;
                continue;
            }

            no = trieSufixos[no][c];
        }
    }

    const quantidadeSufixos: number = trieSufixos.length - 1;
    let resposta: number = 0;

    // Percurso iterativo da trie de prefixos
    const pilha: [number, number][] = [[0, 0]];

    while (pilha.length > 0) {
        const atual: [number, number] = pilha.pop()!;

        const no: number = atual[0];
        const profundidade: number = atual[1];

        if (profundidade > 0)
            resposta += quantidadeSufixos;

        for (let c: number = 0; c < 26; c++) {
            const filho: number = triePrefixos[no][c];

            if (filho !== 0) {
                if (profundidade > 0)
                    resposta -= inicio[c];

                pilha.push([filho, profundidade + 1]);
            }
        }
    }

    //saida
    saida.push(String(resposta));
}

console.log(saida.join('\n'));