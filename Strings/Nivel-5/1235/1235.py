# Beecrowd | 1235 - De Dentro para Fora
# Categoria: Strings | Nível 5 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/1235

import sys

# ENTRADA
N = int(sys.stdin.readline())

# DESENVOLVIMENTO
for _ in range(N):
    frase = sys.stdin.readline().rstrip('\n')

    meio = len(frase) // 2

    esquerda = frase[:meio][::-1]
    direita = frase[meio:][::-1]

    resultado = esquerda + direita

    # SAÍDA
    print(resultado)
