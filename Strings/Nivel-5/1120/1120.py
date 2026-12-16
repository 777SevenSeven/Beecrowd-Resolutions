# Beecrowd | 1120 - Revisão de Contrato
# Categoria: Strings | Nível 5 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/1120

import sys

# ENTRADA
for linha in sys.stdin:
    D, N = linha.split()

    if D == '0' and N == '0':
        break

    # DESENVOLVIMENTO
    resultado = N.replace(D, '')
    resultado = resultado.lstrip('0')

    if not resultado:
        resultado = '0'

    # SAÍDA
    print(resultado)
