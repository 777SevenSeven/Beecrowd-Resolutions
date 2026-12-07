# Beecrowd | 1377 - Recuperador de Arquivos
# Categoria: Strings | Nível 9 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/1377


import sys

# Entrada de Dados
entrada = sys.stdin.buffer.readline

# Desenvolvimento
def contar_substrings(s):
    transicoes = [{}]
    tamanho = [0]
    link = [-1]
    ocorrencias = [0]

    ultimo = 0

    for caractere in s:
        atual = len(transicoes)

        transicoes.append({})
        tamanho.append(tamanho[ultimo] + 1)
        link.append(0)
        ocorrencias.append(1)

        p = ultimo

        while p != -1 and caractere not in transicoes[p]:
            transicoes[p][caractere] = atual
            p = link[p]

        if p == -1:
            link[atual] = 0
        else:
            q = transicoes[p][caractere]

            if tamanho[p] + 1 == tamanho[q]:
                link[atual] = q
            else:
                clone = len(transicoes)

                transicoes.append(transicoes[q].copy())
                tamanho.append(tamanho[p] + 1)
                link.append(link[q])
                ocorrencias.append(0)

                while p != -1 and transicoes[p].get(caractere) == q:
                    transicoes[p][caractere] = clone
                    p = link[p]

                link[q] = clone
                link[atual] = clone

        ultimo = atual

    ordem = sorted(range(len(tamanho)), key=tamanho.__getitem__)

    for v in reversed(ordem):
        pai = link[v]

        if pai != -1:
            ocorrencias[pai] += ocorrencias[v]

    resposta = 0

    for v in range(1, len(tamanho)):
        if ocorrencias[v] >= 2:
            resposta += tamanho[v] - tamanho[link[v]]

    return resposta

# Saída
saida = []

while True:
    linha = entrada().strip()

    if not linha or linha == b"*":
        break

    saida.append(str(contar_substrings(linha)))

sys.stdout.write("\n".join(saida) + "\n")
