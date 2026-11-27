# Beecrowd | 1781 - Guga e a String
# Categoria: Strings | Nível 8
# Link: https://judge.beecrowd.com/pt/problems/view/1781


import sys

entrada = sys.stdin.buffer.read().split()
saida = []
indice = 0

T = int(entrada[indice])
indice += 1

vogais = set(b"aeiou")

for caso in range(1, T + 1):
    s = entrada[indice]
    indice += 1

    n = len(s)

    pos_vogais = []
    pos_consoantes = []

    caracteres_vogais = []
    caracteres_consoantes = []

    rank_vogais = [0] * n
    rank_consoantes = [0] * n

    for i, caractere in enumerate(s):
        if caractere in vogais:
            rank_vogais[i] = len(pos_vogais)
            pos_vogais.append(i)
            caracteres_vogais.append(caractere)
        else:
            rank_consoantes[i] = len(pos_consoantes)
            pos_consoantes.append(i)
            caracteres_consoantes.append(caractere)

    quantidade_vogais = len(pos_vogais)
    quantidade_consoantes = len(pos_consoantes)

    deslocamento_vogais = 0
    deslocamento_consoantes = 0

    Q = int(entrada[indice])
    indice += 1

    saida.append(f"Caso #{caso}:")

    for _ in range(Q):
        tipo = int(entrada[indice])
        indice += 1

        if tipo == 0:
            x = int(entrada[indice])
            indice += 1

            if quantidade_vogais:
                deslocamento_vogais = (
                    deslocamento_vogais + x
                ) % quantidade_vogais

        elif tipo == 1:
            x = int(entrada[indice])
            indice += 1

            if quantidade_consoantes:
                deslocamento_consoantes = (
                    deslocamento_consoantes + x
                ) % quantidade_consoantes

        else:
            resultado = bytearray(n)

            for rank, posicao in enumerate(pos_vogais):
                origem = (
                    rank - deslocamento_vogais
                ) % quantidade_vogais
                resultado[posicao] = caracteres_vogais[origem]

            for rank, posicao in enumerate(pos_consoantes):
                origem = (
                    rank - deslocamento_consoantes
                ) % quantidade_consoantes
                resultado[posicao] = caracteres_consoantes[origem]

            saida.append(resultado.decode())

sys.stdout.buffer.write(
    "\n".join(saida).encode() + b"\n"
)
