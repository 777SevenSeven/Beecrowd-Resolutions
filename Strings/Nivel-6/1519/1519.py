# Beecrowd | 1519 - Abreviações
# Categoria: Strings | Nível 6 | Assunto: Mapa, STL Maps
# Link: https://judge.beecrowd.com/pt/problems/view/1519

import sys
from collections import Counter

# ENTRADA
for linha in sys.stdin.buffer:
    palavras = linha.split()

    if palavras == [b'.']:
        break

    # DESENVOLVIMENTO
    frequencias = Counter(palavras)
    melhores = {}

    for palavra, quantidade in frequencias.items():
        economia = quantidade * (len(palavra) - 2)

        if economia <= 0:
            continue

        inicial = palavra[0]

        if inicial not in melhores or economia > melhores[inicial][0]:
            melhores[inicial] = (economia, palavra)

    abreviadas = {
        inicial: dados[1]
        for inicial, dados in melhores.items()
    }

    frase = b' '.join(
        bytes([palavra[0]]) + b'.'
        if abreviadas.get(palavra[0]) == palavra
        else palavra
        for palavra in palavras
    )

    # SAÍDA
    print(frase.decode())

    escolhidas = sorted(abreviadas.items())

    print(len(escolhidas))

    for inicial, palavra in escolhidas:
        print(f"{chr(inicial)}. = {palavra.decode()}")