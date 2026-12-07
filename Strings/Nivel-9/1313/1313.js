/*
 * Beecrowd | 1313 - Dicionário Portuñol
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1313
 */

const fs = require('fs');

//entrada
const entrada = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let pos = 0;

//variaveis
const saida = [];

//desenvolvimento
while (pos < entrada.length) {
    const p = Number(entrada[pos++]);
    const s = Number(entrada[pos++]);

    if (p === 0 && s === 0)
        break;

    const triePrefixos = [new Int32Array(26)];
    const trieSufixos = [new Int32Array(26)];

    const inicio = new Float64Array(26);

    // Trie de prefixos
    for (let i = 0; i < p; i++) {
        const palavra = entrada[pos++];
        let no = 0;

        for (let j = 0; j < palavra.length; j++) {
            const c = palavra.charCodeAt(j) - 97;

            if (triePrefixos[no][c] === 0) {
                triePrefixos[no][c] = triePrefixos.length;
                triePrefixos.push(new Int32Array(26));
            }

            no = triePrefixos[no][c];
        }
    }

    // Trie de sufixos
    for (let i = 0; i < s; i++) {
        const palavra = entrada[pos++];
        let no = 0;
        let profundidade = 0;

        for (let j = palavra.length - 1; j >= 0; j--) {
            const c = palavra.charCodeAt(j) - 97;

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

    const quantidadeSufixos = trieSufixos.length - 1;
    let resposta = 0;

    // Percurso iterativo da trie de prefixos
    const pilha = [[0, 0]];

    while (pilha.length > 0) {
        const atual = pilha.pop();

        const no = atual[0];
        const profundidade = atual[1];

        if (profundidade > 0)
            resposta += quantidadeSufixos;

        for (let c = 0; c < 26; c++) {
            const filho = triePrefixos[no][c];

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