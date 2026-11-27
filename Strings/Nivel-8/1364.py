# Beecrowd | 1364 - Emoticons :-)
# Categoria: Strings | Nível 8 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/1364


import sys

entrada = sys.stdin.readline
saida = []

while True:
    linha = entrada()
    if not linha:
        break

    n, m = map(int, linha.split())

    if n == 0 and m == 0:
        break

    emoticons = [entrada().rstrip("\r\n") for _ in range(n)]

    total = 0

    for _ in range(m):
        texto = entrada().rstrip("\r\n")
        intervalos = []

        for emoticon in emoticons:
            inicio = 0

            while True:
                posicao = texto.find(emoticon, inicio)

                if posicao == -1:
                    break

                fim = posicao + len(emoticon) - 1
                intervalos.append((fim, posicao))
                inicio = posicao + 1

        intervalos.sort()

        ultima_posicao = -1

        for fim, inicio in intervalos:
            if inicio > ultima_posicao:
                total += 1
                ultima_posicao = fim

    saida.append(str(total))

sys.stdout.write("\n".join(saida) + "\n")
