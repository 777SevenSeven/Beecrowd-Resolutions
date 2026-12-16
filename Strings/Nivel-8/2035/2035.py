# Beecrowd | 2035 - Projetando Camisetas
# Categoria: Strings | Nível 8 | Assunto: Strings
# Link: https://judge.beecrowd.com/pt/problems/view/2035


import sys

entrada = sys.stdin.buffer.read().split()
indice = 0
saida = []

while indice < len(entrada):
    n = int(entrada[indice])
    indice += 1

    if n == -1:
        break

    equipe_a = entrada[indice:indice + n]
    indice += n

    equipe_b = entrada[indice:indice + n]
    indice += n

    filhos = [{}]
    contagem_a = [0]
    contagem_b = [0]

    for equipe, contagem in (
        (equipe_a, contagem_a),
        (equipe_b, contagem_b)
    ):
        for nome in equipe:
            no = 0

            for caractere in nome:
                proximo = filhos[no].get(caractere)

                if proximo is None:
                    proximo = len(filhos)
                    filhos[no][caractere] = proximo

                    filhos.append({})
                    contagem_a.append(0)
                    contagem_b.append(0)

                no = proximo
                contagem[no] += 1

    resposta = 0

    for no in range(1, len(filhos)):
        resposta += min(contagem_a[no], contagem_b[no])

    saida.append(str(resposta))

sys.stdout.write("\n".join(saida) + "\n")
