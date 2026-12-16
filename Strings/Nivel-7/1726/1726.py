# Beecrowd | 1726 - Amigos
# Categoria: Strings | Nível 7 | Assunto: Parsing
# Link: https://judge.beecrowd.com/pt/problems/view/1726


import sys

def avaliar(expressao):
    i = 0
    n = len(expressao)

    def fator():
        nonlocal i

        if expressao[i] == "(":
            i += 1
            resultado = expressao_expr()
            i += 1
            return resultado

        i += 1
        conjunto = set()

        while expressao[i] != "}":
            conjunto.add(expressao[i])
            i += 1

        i += 1
        return conjunto

    def termo():
        nonlocal i

        resultado = fator()

        while i < n and expressao[i] == "*":
            i += 1
            resultado &= fator()

        return resultado

    def expressao_expr():
        nonlocal i

        resultado = termo()

        while i < n and expressao[i] != ")":
            operador = expressao[i]
            i += 1

            proximo = termo()

            if operador == "+":
                resultado |= proximo
            else:
                resultado -= proximo

        return resultado

    resultado = expressao_expr()
    return "{" + "".join(sorted(resultado)) + "}"

saida = []

for linha in sys.stdin:
    linha = linha.strip()

    if linha:
        saida.append(avaliar(linha))

sys.stdout.write("\n".join(saida) + "\n")
