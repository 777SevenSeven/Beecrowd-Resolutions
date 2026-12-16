# Beecrowd | 3166 - Procurando Palavras na Diagonal Principal
# Categoria: Strings | Nível 6 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/3166

import sys
from collections import deque

# ENTRADA
dados = sys.stdin.buffer.read().split()

N, M, P = map(int, dados[:3])

palavras = [dados[i + 3].lower() for i in range(N)]
matriz = [linha.lower() for linha in dados[N + 3:N + 3 + M]]

# DESENVOLVIMENTO
# Construção da Trie do Aho-Corasick.
filhos = [{}]
falha = [0]
saida = [[]]

for indice, palavra in enumerate(palavras):
    for padrao in {palavra, palavra[::-1]}:
        no = 0

        for letra in padrao:
            if letra not in filhos[no]:
                filhos[no][letra] = len(filhos)
                filhos.append({})
                falha.append(0)
                saida.append([])

            no = filhos[no][letra]

        saida[no].append(indice)

# Construção dos links de falha.
fila = deque()

for filho in filhos[0].values():
    fila.append(filho)

while fila:
    no = fila.popleft()

    for letra, proximo in filhos[no].items():
        f = falha[no]

        while f and letra not in filhos[f]:
            f = falha[f]

        falha[proximo] = filhos[f].get(letra, 0)
        saida[proximo].extend(saida[falha[proximo]])

        fila.append(proximo)

# 0 = não encontrada
# 1 = diagonal principal
# 2 = acima
# 3 = abaixo
resultado = [0] * N

def procurar(linha, coluna, tipo):
    no = 0

    while linha < M and coluna < P:
        letra = matriz[linha][coluna]

        while no and letra not in filhos[no]:
            no = falha[no]

        no = filhos[no].get(letra, 0)

        for indice in saida[no]:
            if resultado[indice] == 0:
                resultado[indice] = tipo

        linha += 1
        coluna += 1


# Diagonais que começam na primeira linha.
for coluna in range(P):
    tipo = 1 if coluna == 0 else 2
    procurar(0, coluna, tipo)

# Diagonais que começam na primeira coluna.
for linha in range(1, M):
    procurar(linha, 0, 3)

# SAÍDA
for palavra, tipo in zip(palavras, resultado):
    nome = palavra.decode()

    if tipo == 1:
        print(f'1 Palavra "{nome}" na diagonal principal')
    elif tipo == 2:
        print(f'2 Palavra "{nome}" acima da diagonal principal')
    elif tipo == 3:
        print(f'3 Palavra "{nome}" abaixo da diagonal principal')
    else:
        print(f'4 Palavra "{nome}" inexistente')
