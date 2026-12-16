# Beecrowd | 2827 - Contador de Tokens
# Categoria: Strings | Nível 8
# Link: https://judge.beecrowd.com/pt/problems/view/2827


import sys
from collections import Counter

s = sys.stdin.readline().rstrip("\n").lower()

tokens = Counter(
    s[i:i + 2]
    for i in range(len(s) - 1)
)

if tokens:
    token = min(tokens, key=lambda x: (-tokens[x], x))
    print(f"{token}:{tokens[token]}")
