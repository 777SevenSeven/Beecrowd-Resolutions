/*
 * Beecrowd | 1406 - Jukebox
 * Categoria: Strings | Nível 10 | Assunto: PD
 * Link: https://judge.beecrowd.com/pt/problems/view/1406
 */

import * as fs from 'fs';

const INF: number = 1000000000;

function resolver(titulos: string[], artistas: string[]): number {

    //variaveis
    const n: number = titulos.length;

    const nomesArtistas: string[] = [];
    const indiceArtista: Map<string, number> = new Map();

    for (let i = 0; i < n; i++) {
        const artista = artistas[i];

        if (!indiceArtista.has(artista)) {
            indiceArtista.set(artista, nomesArtistas.length);
            nomesArtistas.push(artista);
        }
    }

    const quantidadeGrupos: number = nomesArtistas.length;

    const grupos: number[] = new Array(n);

    for (let i = 0; i < n; i++) {
        grupos[i] = indiceArtista.get(artistas[i])!;
    }

    const membros: number[][] = [];

    for (let i = 0; i < quantidadeGrupos; i++) {
        membros.push([]);
    }

    for (let i = 0; i < n; i++) {
        membros[grupos[i]].push(i);
    }

    const mascaraTitulos: number = (1 << n) - 1;

    const ocorrenciasTitulos: Map<string, number> = new Map();
    const ocorrenciasArtistas: Map<string, number> = new Map();

    const substringsTitulos: string[][] = new Array(n);
    const substringsArtistas: string[][] = new Array(quantidadeGrupos);

    //entrada

    //desenvolvimento

    // Substrings dos títulos
    for (let i = 0; i < n; i++) {

        const conjunto: Set<string> = new Set();

        for (let inicio = 0; inicio < titulos[i].length; inicio++) {
            for (let fim = inicio + 1; fim <= titulos[i].length; fim++) {
                conjunto.add(titulos[i].substring(inicio, fim));
            }
        }

        substringsTitulos[i] = Array.from(conjunto);

        substringsTitulos[i].sort(
            (a, b) => a.length - b.length
        );

        const lista = substringsTitulos[i];

        for (let j = 0; j < lista.length; j++) {

            const substring = lista[j];

            ocorrenciasTitulos.set(
                substring,
                (ocorrenciasTitulos.get(substring) || 0) | (1 << i)
            );
        }
    }

    // Substrings dos artistas
    for (let grupo = 0; grupo < quantidadeGrupos; grupo++) {

        const artista = nomesArtistas[grupo];
        const conjunto: Set<string> = new Set();

        for (let inicio = 0; inicio < artista.length; inicio++) {
            for (let fim = inicio + 1; fim <= artista.length; fim++) {
                conjunto.add(artista.substring(inicio, fim));
            }
        }

        substringsArtistas[grupo] = Array.from(conjunto);

        substringsArtistas[grupo].sort(
            (a, b) => a.length - b.length
        );

        const lista = substringsArtistas[grupo];

        for (let j = 0; j < lista.length; j++) {

            const substring = lista[j];

            ocorrenciasArtistas.set(
                substring,
                (ocorrenciasArtistas.get(substring) || 0) | (1 << grupo)
            );
        }
    }

    // Menor título
    function menorTitulo(
        i: number,
        artistasAtivos: number,
        artistaExcluido: number
    ): number {

        const bit = 1 << i;
        const outrosTitulos = mascaraTitulos ^ bit;

        artistasAtivos &= ~artistaExcluido;

        const lista = substringsTitulos[i];

        for (let j = 0; j < lista.length; j++) {

            const substring = lista[j];

            if (
                ((ocorrenciasTitulos.get(substring) || 0) & outrosTitulos) !== 0
            ) {
                continue;
            }

            const ocorrencias =
                ocorrenciasArtistas.get(substring) || 0;

            if ((ocorrencias & artistasAtivos) !== 0) {
                continue;
            }

            return substring.length;
        }

        return INF;
    }

    function menorComArtista(
        i: number,
        artistasAtivos: number,
        grupo: number
    ): number {

        let melhor = menorTitulo(
            i,
            artistasAtivos,
            1 << grupo
        );

        const outrosTitulos = mascaraTitulos ^ (1 << i);
        const outrosArtistas = artistasAtivos & ~(1 << grupo);

        const lista = substringsArtistas[grupo];

        for (let j = 0; j < lista.length; j++) {

            const substring = lista[j];

            if (substring.length >= melhor) {
                break;
            }

            const ocorrenciasT =
                ocorrenciasTitulos.get(substring) || 0;

            if ((ocorrenciasT & outrosTitulos) !== 0) {
                continue;
            }

            const ocorrenciasA =
                ocorrenciasArtistas.get(substring) || 0;

            if ((ocorrenciasA & outrosArtistas) !== 0) {
                continue;
            }

            melhor = substring.length;
            break;
        }

        return melhor;
    }

    let resposta = INF;

    // Enumera os artistas cujos campos serão mantidos
    const limite = 1 << quantidadeGrupos;

    for (let artistasAtivos = 0; artistasAtivos < limite; artistasAtivos++) {

        const custos: number[] = new Array(n);

        for (let i = 0; i < n; i++) {
            custos[i] = menorTitulo(i, artistasAtivos, 0);
        }

        let total = 0;
        let valido = true;

        for (let grupo = 0; grupo < quantidadeGrupos; grupo++) {

            const musicas = membros[grupo];

            const artistaAtivo =
                (artistasAtivos & (1 << grupo)) !== 0;

            if (!artistaAtivo) {

                for (let k = 0; k < musicas.length; k++) {

                    const i = musicas[k];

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

            const impossiveis: number[] = [];

            for (let k = 0; k < musicas.length; k++) {

                const i = musicas[k];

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

            for (let k = 0; k < candidatos.length; k++) {

                const i = candidatos[k];

                const custoArtista = menorComArtista(
                    i,
                    artistasAtivos,
                    grupo
                );

                if (custoArtista === INF) {
                    continue;
                }

                let custoOutros = 0;

                for (let j = 0; j < musicas.length; j++) {

                    const outro = musicas[j];

                    if (outro !== i) {
                        custoOutros += custos[outro];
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
const entrada: string[] = fs.readFileSync(0, 'utf8').trim().split(/\s+/);
let posicao: number = 0;

const saidas: number[] = [];

//entrada
while (posicao < entrada.length && entrada[posicao] !== '') {

    const n: number = Number(entrada[posicao++]);

    if (n === 0) {
        break;
    }

    const titulos: string[] = new Array(n);
    const artistas: string[] = new Array(n);

    for (let i = 0; i < n; i++) {
        titulos[i] = entrada[posicao++];
        artistas[i] = entrada[posicao++];
    }

    //desenvolvimento
    saidas.push(resolver(titulos, artistas));
}

//saida
console.log(saidas.join('\n'));