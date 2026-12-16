# Beecrowd | 1664 - Bullshit Bingo
# Categoria: Strings | Nível 7 | Assunto: Processamento de Strings
# Link: https://judge.beecrowd.com/pt/problems/view/1664


import sys
import re
from math import gcd

texto = sys.stdin.read()

palavras = re.findall(r"[a-zA-Z]+", texto)

jogo = set()
soma = 0
quantidade_jogos = 0

for palavra in palavras:
    palavra = palavra.lower()

    if palavra == "bullshit":
        soma += len(jogo)
        quantidade_jogos += 1
        jogo.clear()
    else:
        jogo.add(palavra)

if quantidade_jogos == 0:
    print("0 / 1")
else:
    divisor = gcd(soma, quantidade_jogos)

    numerador = soma // divisor
    denominador = quantidade_jogos // divisor

    print(f"{numerador} / {denominador}")
