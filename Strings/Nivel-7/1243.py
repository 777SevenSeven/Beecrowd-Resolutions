# Beecrowd | 1243 - O Quão Fácil é...
# Categoria: Strings | Nível 7 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/1243


import sys

saida = []

for linha in sys.stdin:
    simbolos = linha.strip().split()

    soma = 0
    quantidade = 0

    for simbolo in simbolos:
        if simbolo.endswith("."):
            palavra = simbolo[:-1]
        else:
            palavra = simbolo

        if palavra and all(
            ("a" <= c <= "z") or ("A" <= c <= "Z")
            for c in palavra
        ):
            soma += len(palavra)
            quantidade += 1

    if quantidade == 0:
        media = 0
    else:
        media = soma // quantidade

    if media <= 3:
        saida.append("250")
    elif media <= 5:
        saida.append("500")
    else:
        saida.append("1000")

sys.stdout.write("\n".join(saida) + "\n")
