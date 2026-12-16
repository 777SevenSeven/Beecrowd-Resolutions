# Beecrowd | 2954 - O Jogo
# Categoria: Strings | Nível 6 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/2954

import sys
import re

# ENTRADA
dados = sys.stdin.read().splitlines()
N = int(dados[0])

# DESENVOLVIMENTO
resultados = []

for frase in dados[1:N + 1]:
    palavras = re.findall(r'[a-zA-Z]+', frase.lower())

    maior_tempo = 0
    tempo_atual = 0

    for palavra in palavras:
        tempo_atual += len(palavra)

        if palavra == 'jogo' or palavra == 'perdi':
            maior_tempo = max(maior_tempo, tempo_atual)
            tempo_atual = 0

    maior_tempo = max(maior_tempo, tempo_atual)
    resultados.append(str(maior_tempo))

# SAÍDA
print('\n'.join(resultados))