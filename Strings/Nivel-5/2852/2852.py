# Beecrowd | 2852 - Troca de Mensagens
# Categoria: Strings | Nível 5
# Link: https://judge.beecrowd.com/pt/problems/view/2852

import sys

# ENTRADA
entrada = sys.stdin.readline

chave = entrada().strip()
N = int(entrada())

vogais = set("aeiou")
tamanho_chave = len(chave)

# DESENVOLVIMENTO
for _ in range(N):
    mensagem = entrada().rstrip('\r\n')

    resultado = []
    indice_chave = 0

    palavras = mensagem.split(' ')

    for palavra in palavras:
        if not palavra:
            resultado.append('')
            continue

        if palavra[0] in vogais:
            resultado.append(palavra)
            continue

        criptografada = []

        for caractere in palavra:
            deslocamento = ord(chave[indice_chave % tamanho_chave]) - ord('a')

            letra = chr(
                (ord(caractere) - ord('a') + deslocamento) % 26
                + ord('a')
            )

            criptografada.append(letra)
            indice_chave += 1

        resultado.append(''.join(criptografada))

    # SAÍDA
    print(' '.join(resultado))