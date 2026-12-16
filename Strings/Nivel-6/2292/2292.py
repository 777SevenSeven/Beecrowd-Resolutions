# Beecrowd | 2292 - Painel LED
# Categoria: Strings | Nível 6 | Assunto: Binário, Ad hoc
# Link: https://judge.beecrowd.com/pt/problems/view/2292

import sys

# ENTRADA
dados = sys.stdin.read().splitlines()
T = int(dados[0])

# DESENVOLVIMENTO
for i in range(1, T + 1):
    P, C = dados[i].split()

    numero = 0

    # Converte o painel em um número binário.
    # A primeira lâmpada representa o bit menos significativo.
    for posicao, lampada in enumerate(P):
        if lampada == 'O':
            numero |= (1 << posicao)

    # Soma a quantidade de alternâncias.
    numero = (numero + int(C)) % (1 << len(P))

    resultado = []

    for posicao in range(len(P)):
        if (numero >> posicao) & 1:
            resultado.append('O')
        else:
            resultado.append('X')

    # SAÍDA
    print(''.join(resultado))