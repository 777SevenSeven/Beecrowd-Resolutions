# Beecrowd | 1667 - HTML
# Categoria: Strings | Nível 9 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/1667


import sys

# Entrada de Dados
tokens = sys.stdin.read().split()

# Desenvolvimento
saida = []
linha = ""

for token in tokens:
    if token == "<br>":
        saida.append(linha)
        linha = ""

    elif token == "<hr>":
        if linha:
            saida.append(linha)
            linha = ""

        saida.append("-" * 80)

    else:
        if not linha:
            linha = token
        elif len(linha) + 1 + len(token) <= 80:
            linha += " " + token
        else:
            saida.append(linha)
            linha = token

if linha:
    saida.append(linha)

# Saída
sys.stdout.write("\n".join(saida) + "\n")
