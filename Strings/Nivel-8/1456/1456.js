/*
 * Beecrowd | 1456 - Brainfuck
 * Categoria: Strings | Nível 8 | Assunto: String, Ad-Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1456
 */

const entrada = require("fs").readFileSync(0, "utf8").split(/\r?\n/);

let t = Number(entrada[0]);
let indice = 1;
let saida = [];

for (let instancia = 1; instancia <= t; instancia++) {

    while (indice < entrada.length && !entrada[indice].trim()) {
        indice++;
    }

    let dados = entrada[indice++];
    let programa = entrada[indice++];

    let memoria = new Uint8Array(30000);
    let ponteiro = 0;
    let pos_dados = 0;
    let ip = 0;

    let saltos = Array(programa.length).fill(-1);
    let pilha = [];

    // Construção dos saltos dos loops
    for (let i = 0; i < programa.length; i++) {
        let comando = programa.charCodeAt(i);

        if (comando === 91) {
            pilha.push(i);
        } else if (comando === 93) {
            let inicio = pilha.pop();
            saltos[inicio] = i;
            saltos[i] = inicio;
        }
    }

    saida.push(`Instancia ${instancia}\n`);

    while (ip < programa.length) {
        let comando = programa.charCodeAt(ip);

        if (comando === 62) {
            ponteiro = (ponteiro + 1) % 30000;

        } else if (comando === 60) {
            ponteiro = (ponteiro - 1 + 30000) % 30000;

        } else if (comando === 43) {
            memoria[ponteiro] = (memoria[ponteiro] + 1) % 256;

        } else if (comando === 45) {
            memoria[ponteiro] = (memoria[ponteiro] - 1 + 256) % 256;

        } else if (comando === 46) {
            saida.push(String.fromCharCode(memoria[ponteiro]));

        } else if (comando === 44) {
            if (pos_dados < dados.length) {
                memoria[ponteiro] = dados.charCodeAt(pos_dados) & 255;
                pos_dados++;
            } else {
                memoria[ponteiro] = 0;
            }

        } else if (comando === 91) {
            if (memoria[ponteiro] === 0) {
                ip = saltos[ip];
            }

        } else if (comando === 93) {
            if (memoria[ponteiro] !== 0) {
                ip = saltos[ip];
            }

        } else if (comando === 35) {
            for (let i = 0; i < 10; i++) {
                saida.push(String.fromCharCode(memoria[i]));
            }
        }

        ip++;
    }

    saida.push("\n\n");
}

process.stdout.write(saida.join(""));