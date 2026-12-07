/*
 * Beecrowd | 1406 - Jukebox
 * Categoria: Strings | Nível 10 | Assunto: PD
 * Link: https://judge.beecrowd.com/pt/problems/view/1406
 */

const fs = require('fs');

const INF = 1000000000;

function resolver(titulos, artistas) {

    //variaveis
    const n = titulos.length;

    const nomesArtistas = [];
    const indiceArtista = new Map();

    for (const artista of artistas) {
        if (!indiceArtista.has(artista)) {
            indiceArtista.set(artista, nomesArtistas.length);
            nomesArtistas.push(artista);
        }
    }

    const quantidadeGrupos = nomesArtistas.length;

    const grupos = new Array(n);

    for (let i = 0; i < n; i++) {
        grupos[i] = indiceArtista.get(artistas[i]);
    }

    const membros = Array.from(
        { length: quantidadeGrupos },
        () => []
    );

    for (let i = 0; i < n; i++) {
        membros[grupos[i]].push(i);
    }

    const mascaraTitulos = (1n << BigInt(n)) - 1n;

    const ocorrenciasTitulos = new Map();
    const ocorrenciasArtistas = new Map();

    const substringsTitulos = new Array(n);
    const substringsArtistas = new Array(quantidadeGrupos);

    //entrada

    //desenvolvimento

    // Substrings dos títulos
    for (let i = 0; i < n; i++) {

        const conjunto = new Set();

        for (let inicio = 0; inicio < titulos[i].length; inicio++) {
            for (let fim = inicio + 1; fim <= titulos[i].length; fim++) {
                conjunto.add(titulos[i].substring(inicio, fim));
            }
        }

        substringsTitulos[i] = Array.from(conjunto);

        substringsTitulos[i].sort(
            (a, b) => a.length - b.length
        );

        for (const substring of conjunto) {
            ocorrenciasTitulos.set(
                substring,
                (ocorrenciasTitulos.get(substring) || 0n) | (1n << BigInt(i))
            );
        }
    }

    // Substrings dos artistas
    for (let grupo = 0; grupo < quantidadeGrupos; grupo++) {

        const artista = nomesArtistas[grupo];
        const conjunto = new Set();

        for (let inicio = 0; inicio < artista.length; inicio++) {
            for (let fim = inicio + 1; fim <= artista.length; fim++) {
                conjunto.add(artista.substring(inicio, fim));
            }
        }

        substringsArtistas[grupo] = Array.from(conjunto);

        substringsArtistas[grupo].sort(
            (a, b) => a.length - b.length
        );

        for (const substring of conjunto) {
            ocorrenciasArtistas.set(
                substring,
                (ocorrenciasArtistas.get(substring) || 0n) | (1n << BigInt(grupo))
            );
        }
    }

    // Menor título
    function menorTitulo(i, artistasAtivos, artistaExcluido) {

        const bit = 1n << BigInt(i);
        const outrosTitulos = mascaraTitulos ^ bit;

        artistasAtivos &= ~artistaExcluido;

        for (const substring of substringsTitulos[i]) {

            if (
                (ocorrenciasTitulos.get(substring) & outrosTitulos) !== 0n
            ) {
                continue;
            }

            const ocorrencias =
                ocorrenciasArtistas.get(substring) || 0n;

            if ((ocorrencias & artistasAtivos) !== 0n) {
                continue;
            }

            return substring.length;
        }

        return INF;
    }

    function menorComArtista(i, artistasAtivos, grupo) {

        let melhor = menorTitulo(
            i,
            artistasAtivos,
            1n << BigInt(grupo)
        );

        const outrosTitulos = mascaraTitulos ^ (1n << BigInt(i));
        const outrosArtistas = artistasAtivos & ~(1n << BigInt(grupo));

        for (const substring of substringsArtistas[grupo]) {

            if (substring.length >= melhor) {
                break;
            }

            const ocorrenciasT =
                ocorrenciasTitulos.get(substring) || 0n;

            if ((ocorrenciasT & outrosTitulos) !== 0n) {
                continue;
            }

            const ocorrenciasA =
                ocorrenciasArtistas.get(substring) || 0n;

            if ((ocorrenciasA & outrosArtistas) !== 0n) {
                continue;
            }

            melhor = substring.length;
            break;
        }

        return melhor;
    }

    let resposta = INF;

    // Enumera os artistas cujos campos serão mantidos
    const limite = 1n << BigInt(quantidadeGrupos);

    for (
        let artistasAtivos = 0n;
        artistasAtivos < limite;
        artistasAtivos++
    ) {

        const custos = new Array(n);

        for (let i = 0; i < n; i++) {
            custos[i] = menorTitulo(i, artistasAtivos, 0n);
        }

        let total = 0;
        let valido = true;

        for (let grupo = 0; grupo < quantidadeGrupos; grupo++) {

            const musicas = membros[grupo];

            const artistaAtivo =
                (artistasAtivos & (1n << BigInt(grupo))) !== 0n;

            if (!artistaAtivo) {

                for (const i of musicas) {

                    if (custos[i] === INF) {
                        valido = false;
                        break;
                    }

                    total += custos[i];
                }

                if (!valido) {
                    break;
                }

                continue;
            }

            const impossiveis = [];

            for (const i of musicas) {
                if (custos[i] === INF) {
                    impossiveis.push(i);
                }
            }

            if (impossiveis.length > 1) {
                valido = false;
                break;
            }

            const candidatos = impossiveis.length === 0
                ? musicas
                : impossiveis;

            let melhorGrupo = INF;

            for (const i of candidatos) {

                const custoArtista = menorComArtista(
                    i,
                    artistasAtivos,
                    grupo
                );

                if (custoArtista === INF) {
                    continue;
                }

                let custoOutros = 0;

                for (const j of musicas) {
                    if (j !== i) {
                        custoOutros += custos[j];
                    }
                }

                melhorGrupo = Math.min(
                    melhorGrupo,
                    custoArtista + custoOutros
                );
            }

            if (melhorGrupo === INF) {
                valido = false;
                break;
            }

            total += melhorGrupo;
        }

        if (valido) {
            resposta = Math.min(resposta, total);
        }
    }

    //saida
    return resposta;
}

//variaveis
const entrada = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let posicao = 0;

const saidas = [];

//entrada
while (posicao < entrada.length) {

    const n = Number(entrada[posicao++]);

    if (n === 0) {
        break;
    }

    const titulos = new Array(n);
    const artistas = new Array(n);

    for (let i = 0; i < n; i++) {
        titulos[i] = entrada[posicao++];
        artistas[i] = entrada[posicao++];
    }

    //desenvolvimento
    saidas.push(resolver(titulos, artistas));
}

//saida
console.log(saidas.join('\n'));