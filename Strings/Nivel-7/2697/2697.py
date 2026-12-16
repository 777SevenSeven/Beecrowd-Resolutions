# Beecrowd | 2697 - Sequencia Completa de Naebbirac
# Categoria: Strings | Nível 7
# Link: https://judge.beecrowd.com/pt/problems/view/2697

import sys

# ENTRADA
dados = list(map(int, sys.stdin.read().split()))
K, N = dados[0], dados[1]
S = dados[2:]

# DESENVOLVIMENTO
contagem = [0] * (K + 1)

for x in S:
    contagem[x] += 1

resposta = "*"

# Verifica se é necessário adicionar um número
if (N + 1) % K == 0:
    q = (N + 1) // K
    faltando = [i for i in range(1, K + 1) if contagem[i] == q - 1]
    corretos = [i for i in range(1, K + 1) if contagem[i] == q]

    if len(faltando) == 1 and len(corretos) == K - 1:
        resposta = "+" + str(faltando[0])

# Verifica se é necessário remover um número
if (N - 1) % K == 0:
    q = (N - 1) // K
    excesso = [i for i in range(1, K + 1) if contagem[i] == q + 1]
    corretos = [i for i in range(1, K + 1) if contagem[i] == q]

    if len(excesso) == 1 and len(corretos) == K - 1:
        resposta = "-" + str(excesso[0])

# Verifica se é necessário substituir um número
if N % K == 0:
    q = N // K
    excesso = [i for i in range(1, K + 1) if contagem[i] == q + 1]
    faltando = [i for i in range(1, K + 1) if contagem[i] == q - 1]
    corretos = [i for i in range(1, K + 1) if contagem[i] == q]

    if len(excesso) == 1 and len(faltando) == 1 and len(corretos) == K - 2:
        resposta = "-" + str(excesso[0]) + " +" + str(faltando[0])

# SAÍDA
print(resposta)
