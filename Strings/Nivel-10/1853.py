# Beecrowd | 1853 - O Jogo da Confiança de Daenerys
# Categoria: Strings | Nível 10 | Assunto: Aho-Corasick, Grundy Number…
# Link: https://judge.beecrowd.com/pt/problems/view/1853

import sys
from collections import deque


def resolver(adjetivos, strings, limites, L):
    # Trie
    filhos = [[-1] * L]
    falha = [0]
    proibido = [False]

    for palavra in adjetivos:
        estado = 0

        for c in palavra:
            letra = ord(c) - 97

            if filhos[estado][letra] == -1:
                filhos[estado][letra] = len(filhos)
                filhos.append([-1] * L)
                falha.append(0)
                proibido.append(False)

            estado = filhos[estado][letra]

        proibido[estado] = True

    # Aho-Corasick
    fila = deque()

    for letra in range(L):
        proximo = filhos[0][letra]

        if proximo == -1:
            filhos[0][letra] = 0
        else:
            fila.append(proximo)

    while fila:
        estado = fila.popleft()

        if proibido[falha[estado]]:
            proibido[estado] = True

        for letra in range(L):
            proximo = filhos[estado][letra]

            if proximo == -1:
                filhos[estado][letra] = filhos[falha[estado]][letra]
            else:
                falha[proximo] = filhos[falha[estado]][letra]
                fila.append(proximo)

    quantidade = len(filhos)

    # Grundy por estado do automato e quantidade de letras adicionadas
    max_f = max(limites)
    grundy = [[0] * (max_f + 1) for _ in range(quantidade)]

    for restantes in range(1, max_f + 1):
        for estado in range(quantidade):
            if proibido[estado]:
                continue

            vistos = [False] * (L + 1)

            for letra in range(L):
                proximo = filhos[estado][letra]
        
                if proibido[proximo]:
                    valor = 0
                else:
                    valor = grundy[proximo][restantes - 1]
            
                if valor <= L:
                    vistos[valor] = True

            g = 0
            while g <= L and vistos[g]:
                g += 1

            grundy[estado][restantes] = g

    # XOR dos Grundy de cada string
    xor_total = 0

    for s, limite in zip(strings, limites):
        estado = 0

        for c in s:
            estado = filhos[estado][ord(c) - 97]

        xor_total ^= grundy[estado][limite]

    return "Tyrion" if xor_total else "Daenerys"


# Entrada de Dados
dados = sys.stdin.buffer.read().split()
posicao = 0
saida = []

while posicao < len(dados):
    D = int(dados[posicao])
    L = int(dados[posicao + 1])
    posicao += 2

    adjetivos = [
        dados[posicao + i].decode()
        for i in range(D)
    ]
    posicao += D

    S = int(dados[posicao])
    posicao += 1

    strings = []
    limites = []

    for _ in range(S):
        strings.append(dados[posicao].decode())
        limites.append(int(dados[posicao + 1]))
        posicao += 2

    # Desenvolvimento
    saida.append(resolver(adjetivos, strings, limites, L))

# Saída
sys.stdout.write("\n".join(saida) + "\n")