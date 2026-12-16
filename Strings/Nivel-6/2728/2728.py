# Beecrowd | 2728 - Grace Hopper, a Vovó do Cobol
# Categoria: Strings | Nível 6 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/2728

import sys

# ENTRADA
for linha in sys.stdin:
    palavras = linha.strip().split('-')

    # DESENVOLVIMENTO
    codigo = "COBOL"
    correto = True

    if len(palavras) != 5:
        correto = False
    else:
        for palavra, letra in zip(palavras, codigo):
            palavra = palavra.upper()

            if palavra[0] != letra and palavra[-1] != letra:
                correto = False
                break

    # SAÍDA
    print("GRACE HOPPER" if correto else "BUG")
