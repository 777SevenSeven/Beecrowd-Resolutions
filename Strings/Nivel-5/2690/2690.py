# Beecrowd | 2690 - Nova Senha RA
# Categoria: Strings | Nível 5
# Link: https://judge.beecrowd.com/pt/problems/view/2690

import sys

# ENTRADA
N = int(sys.stdin.readline())

grupos = [
    ("GQ", "aku", "0"),
    ("IS", "blv", "1"),
    ("EOY", "cmw", "2"),
    ("FPZ", "dnx", "3"),
    ("JT", "eoy", "4"),
    ("DNX", "fpz", "5"),
    ("AKU", "gq", "6"),
    ("CMW", "hr", "7"),
    ("BLV", "is", "8"),
    ("HR", "jt", "9")
]

# DESENVOLVIMENTO
mapa = {}

for maiusculas, minusculas, numero in grupos:
    for letra in maiusculas + minusculas:
        mapa[letra] = numero

resultados = []

for _ in range(N):
    senha = sys.stdin.readline().rstrip('\r\n')

    numeros = []

    for caractere in senha:
        if caractere != ' ':
            numeros.append(mapa[caractere])

    # SAÍDA
    resultados.append(''.join(numeros)[:12])

print('\n'.join(resultados))