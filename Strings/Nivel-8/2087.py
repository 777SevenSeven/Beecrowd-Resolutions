# Beecrowd | 2087 - Conjuntos Bons e Ruins
# Categoria: Strings | Nível 8 | Assunto: Trie
# Link: https://judge.beecrowd.com/pt/problems/view/2087


import sys

entrada = sys.stdin.buffer.read().split()
indice = 0
saida = []

while indice < len(entrada):
    n = int(entrada[indice])
    indice += 1

    if n == 0:
        break

    palavras = entrada[indice:indice + n]
    indice += n

    palavras.sort()

    bom = True

    for i in range(n - 1):
        if palavras[i + 1].startswith(palavras[i]):
            bom = False
            break

    if bom:
        saida.append("Conjunto Bom")
    else:
        saida.append("Conjunto Ruim")

sys.stdout.write("\n".join(saida) + "\n")
