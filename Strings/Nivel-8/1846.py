# Beecrowd | 1846 - Numero Para Nome
# Categoria: Strings | Nível 8 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/1846


import sys

unidades = [
    "zero", "um", "dois", "tres", "quatro",
    "cinco", "seis", "sete", "oito", "nove"
]

especiais = {
    10: "dez",
    11: "onze",
    12: "doze",
    13: "treze",
    14: "quatorze",
    15: "quinze",
    16: "dezesseis",
    17: "dezessete",
    18: "dezoito",
    19: "dezenove"
}

dezenas = [
    "", "", "vinte", "trinta", "quarenta",
    "cinquenta", "sessenta", "setenta",
    "oitenta", "noventa"
]

centenas = [
    "", "cento", "duzentos", "trezentos",
    "quatrocentos", "quinhentos", "seiscentos",
    "setecentos", "oitocentos", "novecentos"
]

def escrever_grupo(n):
    if n == 0:
        return ""

    if n == 100:
        return "cem"

    partes = []

    if n >= 100:
        partes.append(centenas[n // 100])
        n %= 100

    if n >= 20:
        partes.append(dezenas[n // 10])
        n %= 10

    elif n >= 10:
        partes.append(especiais[n])
        n = 0

    if n > 0:
        partes.append(unidades[n])

    return " e ".join(partes)

def escrever_numero(n):
    if n == 0:
        return "zero"

    if n < 1000:
        return escrever_grupo(n)

    milhares = n // 1000
    resto = n % 1000

    if milhares == 1:
        resultado = "mil"
    else:
        resultado = escrever_grupo(milhares) + " mil"

    if resto == 0:
        return resultado

    if resto < 100 or resto % 100 == 0:
        resultado += " e " + escrever_grupo(resto)
    else:
        resultado += " " + escrever_grupo(resto)

    return resultado

saida = []

for linha in sys.stdin:
    n = int(linha)
    saida.append(escrever_numero(n))

sys.stdout.write("\n".join(saida) + "\n")
