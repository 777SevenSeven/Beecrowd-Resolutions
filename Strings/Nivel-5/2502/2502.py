# Beecrowd | 2502 - Decifrando a Carta Criptografada
# Categoria: Strings | Nível 5
# Link: https://judge.beecrowd.com/pt/problems/view/2502

import sys

# ENTRADA
entrada = sys.stdin.readline
saida = []

while True:
    linha = entrada()

    if not linha:
        break

    C, N = map(int, linha.split())

    cifra = entrada().rstrip('\r\n')
    substituicao = entrada().rstrip('\r\n')

    # DESENVOLVIMENTO
    mapa = {}

    for a, b in zip(cifra, substituicao):
        origem_a = a.lower() if a.isalpha() else a
        origem_b = b.lower() if b.isalpha() else b

        destino_a = b.lower() if b.isalpha() else b
        destino_b = a.lower() if a.isalpha() else a

        mapa[origem_a] = destino_a
        mapa[origem_b] = destino_b

    for _ in range(N):
        frase = entrada().rstrip('\r\n')
        resultado = []

        for c in frase:
            chave = c.lower() if c.isalpha() else c

            if chave not in mapa:
                resultado.append(c)
                continue

            destino = mapa[chave]

            if destino.isalpha():
                if c.isupper():
                    destino = destino.upper()
                else:
                    destino = destino.lower()

            resultado.append(destino)

        # SAÍDA
        saida.append(''.join(resultado))

    saida.append('')

sys.stdout.write('\n'.join(saida) + '\n')