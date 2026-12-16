# Beecrowd | 2132 - Não é Mais Um Joguinho Canadense!
# Categoria: Strings | Nível 5 | Assunto: Strings, Contagem
# Link: https://judge.beecrowd.com/pt/problems/view/2132

import sys

# ENTRADA
palavras = sys.stdin.read().split()

# DESENVOLVIMENTO
resultados = []

for k, palavra in enumerate(palavras, 1):
    n = len(palavra)
    total = 0

    for i, letra in enumerate(palavra):
        if letra == 'b':
            total += 2 ** (n - i - 1)

    # SAÍDA
    resultados.append(f"Palavra {k}\n{total}")

sys.stdout.write('\n\n'.join(resultados) + '\n\n')