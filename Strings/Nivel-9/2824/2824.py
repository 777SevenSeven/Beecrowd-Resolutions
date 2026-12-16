# Beecrowd | 2824 - Pudim
# Categoria: Strings | Nível 9
# Link: https://judge.beecrowd.com/pt/problems/view/2824

import sys

# Entrada de Dados
busca, artigo = sys.stdin.buffer.read().split()

# Desenvolvimento
mascaras = [0] * 256

for i, caractere in enumerate(busca):
    mascaras[caractere] |= 1 << i

estado = 0

for caractere in artigo:
    x = mascaras[caractere] | estado
    y = (estado << 1) | 1
    estado = x & ~(x - y)

# Saída
print(estado.bit_count())
