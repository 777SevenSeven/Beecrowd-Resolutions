# Beecrowd | 2336 - ABC
# Categoria: Strings | Nível 7
# Link: https://judge.beecrowd.com/pt/problems/view/2336

# ENTRADA
import sys

strings = sys.stdin.read().splitlines()

# DESENVOLVIMENTO
MOD = 10**9 + 7

for s in strings:
    numero = 0

    for letra in s:
        valor = ord(letra) - ord('A')
        numero = (numero * 26 + valor) % MOD

    # SAÍDA
    print(numero)
