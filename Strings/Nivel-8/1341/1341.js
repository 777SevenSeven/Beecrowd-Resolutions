/*
 * Beecrowd | 1341 - Crianças em uma Grade
 * Categoria: Strings | Nível 8 | Assunto: Strings; Maior Subsequência…
 * Link: https://judge.beecrowd.com/pt/problems/view/1341
 */

const entrada = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);
let indice = 0;

function construir_caminho(grid, x, y, passos) {
    let caminho = [];

    caminho.push(grid[x].charCodeAt(y));

    for (let movimento of passos) {
        if (movimento === "N") {
            x--;
        } else if (movimento === "S") {
            x++;
        } else if (movimento === "E") {
            y++;
        } else {
            y--;
        }

        caminho.push(grid[x].charCodeAt(y));
    }

    return caminho;
}

function lcs_bitmask(a, b) {
    let mascaras = Array(128).fill(0n);

    for (let i = 0; i < b.length; i++) {
        mascaras[b[i]] |= 1n << BigInt(i);
    }

    let estado = 0n;

    for (let caractere of a) {
        let x = mascaras[caractere] | estado;
        let y = (estado << 1n) | 1n;

        estado = x & ~(x - y);
    }

    let resultado = 0;

    while (estado > 0n) {
        estado &= estado - 1n;
        resultado++;
    }

    return resultado;
}

let t = Number(entrada[indice++]);
let saida = [];

for (let caso = 1; caso <= t; caso++) {
    let h = Number(entrada[indice++]);
    let w = Number(entrada[indice++]);

    let grid = [];

    for (let i = 0; i < h; i++) {
        grid.push(entrada[indice++]);
    }

    let n = Number(entrada[indice++]);
    let xa = Number(entrada[indice++]);
    let ya = Number(entrada[indice++]);

    let passos_a = n > 0 ? entrada[indice++] : "";

    let m = Number(entrada[indice++]);
    let xb = Number(entrada[indice++]);
    let yb = Number(entrada[indice++]);

    let passos_b = m > 0 ? entrada[indice++] : "";

    let caminho_a = construir_caminho(
        grid, xa - 1, ya - 1, passos_a
    );

    let caminho_b = construir_caminho(
        grid, xb - 1, yb - 1, passos_b
    );

    let comum = lcs_bitmask(caminho_a, caminho_b);

    let removidos_a = caminho_a.length - comum;
    let removidos_b = caminho_b.length - comum;

    saida.push(
        `Case ${caso}: ${removidos_a} ${removidos_b}`
    );
}

process.stdout.write(saida.join("\n") + "\n");