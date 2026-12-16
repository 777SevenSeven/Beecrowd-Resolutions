# Beecrowd | 1237 - Comparação de Substring
# Categoria: Strings | Nível 6 | Assunto: Maior Subsequência Comum (L…
# Link: https://judge.beecrowd.com/pt/problems/view/1237

# ENTRADA
import sys

linhas = sys.stdin.read().splitlines()

# DESENVOLVIMENTO
for i in range(0, len(linhas), 2):
    a = linhas[i]
    b = linhas[i + 1]

    menor = 0
    maior = min(len(a), len(b))
    resposta = 0

    while menor <= maior:
        meio = (menor + maior) // 2
        encontrou = False

        partes = set(a[j:j + meio] for j in range(len(a) - meio + 1))

        for j in range(len(b) - meio + 1):
            if b[j:j + meio] in partes:
                encontrou = True
                break

        if encontrou:
            resposta = meio
            menor = meio + 1
        else:
            maior = meio - 1

    # SAÍDA
    print(resposta)
