# Beecrowd | 1406 - Jukebox
# Categoria: Strings | Nível 10 | Assunto: PD
# Link: https://judge.beecrowd.com/pt/problems/view/1406

import sys

INF = 10**9


def resolver(titulos, artistas):
    n = len(titulos)

    nomes_artistas = list(dict.fromkeys(artistas))
    indice_artista = {
        nome: i for i, nome in enumerate(nomes_artistas)
    }

    grupos = [indice_artista[a] for a in artistas]
    quantidade_grupos = len(nomes_artistas)

    membros = [[] for _ in range(quantidade_grupos)]

    for i, grupo in enumerate(grupos):
        membros[grupo].append(i)

    mascara_titulos = (1 << n) - 1

    ocorrencias_titulos = {}
    ocorrencias_artistas = {}

    substrings_titulos = []
    substrings_artistas = []

    # Substrings dos títulos
    for i, titulo in enumerate(titulos):
        substrings = sorted(
            {
                titulo[inicio:fim]
                for inicio in range(len(titulo))
                for fim in range(inicio + 1, len(titulo) + 1)
            },
            key=len
        )

        substrings_titulos.append(substrings)

        for substring in set(substrings):
            ocorrencias_titulos[substring] = (
                ocorrencias_titulos.get(substring, 0) | (1 << i)
            )

    # Substrings dos artistas
    for grupo, artista in enumerate(nomes_artistas):
        substrings = sorted(
            {
                artista[inicio:fim]
                for inicio in range(len(artista))
                for fim in range(inicio + 1, len(artista) + 1)
            },
            key=len
        )

        substrings_artistas.append(substrings)

        for substring in set(substrings):
            ocorrencias_artistas[substring] = (
                ocorrencias_artistas.get(substring, 0) | (1 << grupo)
            )

    def menor_titulo(i, artistas_ativos, artista_excluido=0):
        bit = 1 << i
        outros_titulos = mascara_titulos ^ bit
        artistas_ativos &= ~artista_excluido

        for substring in substrings_titulos[i]:
            if ocorrencias_titulos[substring] & outros_titulos:
                continue

            if ocorrencias_artistas.get(substring, 0) & artistas_ativos:
                continue

            return len(substring)

        return INF

    def menor_com_artista(i, artistas_ativos, grupo):
        bit = 1 << i

        melhor = menor_titulo(
            i,
            artistas_ativos,
            1 << grupo
        )

        outros_titulos = mascara_titulos ^ bit
        outros_artistas = artistas_ativos & ~(1 << grupo)

        for substring in substrings_artistas[grupo]:
            if len(substring) >= melhor:
                break

            if ocorrencias_titulos.get(substring, 0) & outros_titulos:
                continue

            if ocorrencias_artistas.get(substring, 0) & outros_artistas:
                continue

            melhor = len(substring)
            break

        return melhor

    resposta = INF

    # Enumera os artistas cujos campos serão mantidos
    for artistas_ativos in range(1 << quantidade_grupos):
        custos = [
            menor_titulo(i, artistas_ativos)
            for i in range(n)
        ]

        total = 0
        valido = True

        for grupo in range(quantidade_grupos):
            musicas = membros[grupo]
            artista_ativo = artistas_ativos & (1 << grupo)

            if not artista_ativo:
                if any(custos[i] == INF for i in musicas):
                    valido = False
                    break

                total += sum(custos[i] for i in musicas)
                continue

            impossiveis = [
                i for i in musicas
                if custos[i] == INF
            ]

            if len(impossiveis) > 1:
                valido = False
                break

            if impossiveis:
                candidatos = impossiveis
            else:
                candidatos = musicas

            melhor_grupo = INF

            for i in candidatos:
                custo_artista = menor_com_artista(
                    i,
                    artistas_ativos,
                    grupo
                )

                if custo_artista == INF:
                    continue

                custo_outros = sum(
                    custos[j] for j in musicas if j != i
                )

                melhor_grupo = min(
                    melhor_grupo,
                    custo_artista + custo_outros
                )

            if melhor_grupo == INF:
                valido = False
                break

            total += melhor_grupo

        if valido:
            resposta = min(resposta, total)

    return resposta


# Entrada de Dados
dados = sys.stdin.read().split()
posicao = 0
saidas = []

while posicao < len(dados):
    n = int(dados[posicao])
    posicao += 1

    if n == 0:
        break

    titulos = dados[posicao:posicao + 2 * n:2]
    artistas = dados[posicao + 1:posicao + 2 * n:2]
    posicao += 2 * n

    # Desenvolvimento
    saidas.append(str(resolver(titulos, artistas)))

# Saída
sys.stdout.write("\n".join(saidas) + "\n")