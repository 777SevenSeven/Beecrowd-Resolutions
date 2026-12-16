# Beecrowd | 2025 - Joulupukki
# Categoria: Strings | Nível 5 | Assunto: Ad Hoc, substring
# Link: https://judge.beecrowd.com/pt/problems/view/2025

import sys
import re

# ENTRADA
N = int(sys.stdin.readline())

# DESENVOLVIMENTO
padrao = re.compile(r'(?<![A-Za-z])[A-Za-z]oulupukk[A-Za-z](?![A-Za-z])')

for _ in range(N):
    linha = sys.stdin.readline()

    resultado = padrao.sub('Joulupukki', linha)

    # SAÍDA
    print(resultado, end='')
