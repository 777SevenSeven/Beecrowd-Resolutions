# Beecrowd | 2535 - Feira de Adoção
# Categoria: Strings | Nível 6 | Assunto: Iniciante
# Link: https://judge.beecrowd.com/pt/problems/view/2535

import sys

# ENTRADA
dados = sys.stdin.read().splitlines()
pos = 0

while pos < len(dados):
    if not dados[pos].strip():
        pos += 1
        continue

    N = int(dados[pos])
    pos += 1

    # DESENVOLVIMENTO
    total = 0

    for _ in range(N):
        especie = dados[pos]
        raca = dados[pos + 1]
        nome = dados[pos + 2]
        pos += 3

        # Ignora a linha em branco após cada filhote.
        if pos < len(dados) and dados[pos] == '':
            pos += 1

        if especie != 'cachorro':
            continue

        palavras = nome.split()

        if len(palavras) < 2:
            continue

        inicial_raca = raca[0]

        if any(palavra[0] == inicial_raca for palavra in palavras):
            total += 1

    # SAÍDA
    print(total)