# Beecrowd | 2678 - Discagem de Voz
# Categoria: Strings | Nível 5
# Link: https://judge.beecrowd.com/pt/problems/view/2678

import sys

# ENTRADA
teclado = {
    **dict.fromkeys("ABC", "2"),
    **dict.fromkeys("DEF", "3"),
    **dict.fromkeys("GHI", "4"),
    **dict.fromkeys("JKL", "5"),
    **dict.fromkeys("MNO", "6"),
    **dict.fromkeys("PQRS", "7"),
    **dict.fromkeys("TUV", "8"),
    **dict.fromkeys("WXYZ", "9")
}

# DESENVOLVIMENTO
for linha in sys.stdin:
    resultado = []

    for c in linha.rstrip('\r\n'):
        if c.isascii() and c.isalpha():
            resultado.append(teclado[c.upper()])
        elif c in '0123456789*#':
            resultado.append(c)

    # SAÍDA
    print(''.join(resultado))