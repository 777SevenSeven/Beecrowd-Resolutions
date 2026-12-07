# Beecrowd | 1859 - Arqueologia Congelante
# Categoria: Strings | Nível 10 | Assunto: Sufixos, corte mínimo
# Link: https://judge.beecrowd.com/pt/problems/view/1859


import sys


MOD1 = 1000000007
MOD2 = 1000000009
BASE = 911382323


def hashes_circulares(s, k):
    n = len(s)

    if k == 0:
        return {0}

    texto = s + s[:k - 1]

    h1 = 0
    h2 = 0

    for i in range(k):
        c = texto[i]
        h1 = (h1 * BASE + c) % MOD1
        h2 = (h2 * BASE + c) % MOD2

    pot1 = pow(BASE, k - 1, MOD1)
    pot2 = pow(BASE, k - 1, MOD2)

    resultado = {((h1 << 32) | h2)}

    for i in range(1, n):
        antigo = texto[i - 1]
        novo = texto[i + k - 1]

        h1 = ((h1 - antigo * pot1) * BASE + novo) % MOD1
        h2 = ((h2 - antigo * pot2) * BASE + novo) % MOD2

        resultado.add((h1 << 32) | h2)

    return resultado


def corte_minimo(grafo):
    n = len(grafo)

    if n <= 1:
        return 0

    vertices = list(range(n))
    melhor = 10**9

    while len(vertices) > 1:
        usados = [False] * n
        pesos = [0] * n
        anterior = -1

        for passo in range(len(vertices)):
            escolhido = -1

            for v in vertices:
                if not usados[v] and (
                    escolhido == -1 or pesos[v] > pesos[escolhido]
                ):
                    escolhido = v

            if passo == len(vertices) - 1:
                melhor = min(melhor, pesos[escolhido])

                if melhor == 0:
                    return 0

                for v in vertices:
                    if v != escolhido and v != anterior:
                        grafo[anterior][v] += grafo[escolhido][v]
                        grafo[v][anterior] = grafo[anterior][v]

                vertices.remove(escolhido)
                break

            usados[escolhido] = True
            anterior = escolhido

            for v in vertices:
                if not usados[v]:
                    pesos[v] += grafo[escolhido][v]

    return melhor


def resolver(strings, P):
    n = len(strings)
    tamanhos = [len(s) for s in strings]

    if P == 0:
        return n - 1

    # Comprimento mínimo necessário para cada par
    comprimento = [
        [
            (min(tamanhos[i], tamanhos[j]) * P + 99) // 100
            for j in range(n)
        ]
        for i in range(n)
    ]

    grafo = [[0] * n for _ in range(n)]

    # Agrupar pares pelo comprimento necessário
    grupos = {}

    for i in range(n):
        for j in range(i + 1, n):
            k = comprimento[i][j]
            grupos.setdefault(k, []).append((i, j))

    # Encontrar pares parentes por hashing circular
    for k, pares in grupos.items():
        if k == 0:
            for i, j in pares:
                grafo[i][j] = 1
                grafo[j][i] = 1
            continue

        proprietarios = {}

        for i, s in enumerate(strings):
            if len(s) < k:
                continue

            for h in hashes_circulares(s, k):
                proprietarios[h] = proprietarios.get(h, 0) | (1 << i)

        pares_relevantes = set(pares)

        for mascara in proprietarios.values():
            if mascara.bit_count() < 2:
                continue

            indices = []
            bits = mascara

            while bits:
                bit = bits & -bits
                indices.append(bit.bit_length() - 1)
                bits -= bit

            for a in range(len(indices)):
                i = indices[a]

                for b in range(a + 1, len(indices)):
                    j = indices[b]

                    if (i, j) in pares_relevantes:
                        grafo[i][j] = 1
                        grafo[j][i] = 1

    return corte_minimo(grafo)


# Entrada de Dados
dados = sys.stdin.buffer.read().split()
posicao = 0
saida = []

while posicao < len(dados):
    n = int(dados[posicao])
    P = int(dados[posicao + 1])
    posicao += 2

    strings = [
        dados[posicao + i]
        for i in range(n)
    ]
    posicao += n

    # Desenvolvimento
    saida.append(str(resolver(strings, P)))

# Saída
sys.stdout.write("\n".join(saida) + "\n")
