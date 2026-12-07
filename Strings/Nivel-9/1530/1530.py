# Beecrowd | 1530 - Quantas Substrings?
# Categoria: Strings | Nível 9 | Assunto: Autômato de sufixos
# Link: https://judge.beecrowd.com/pt/problems/view/1530


import sys

# Desenvolvimento
def resolver(instrucoes):
    transicoes = [{}]
    tamanho = [0]
    link = [-1]

    ultimo = 0
    total = 0
    saida = []

    for caractere in instrucoes:
        if caractere == 63:
            saida.append(str(total))
            continue

        atual = len(transicoes)

        transicoes.append({})
        tamanho.append(tamanho[ultimo] + 1)
        link.append(0)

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

                while p != -1 and transicoes[p].get(caractere) == q:
                    transicoes[p][caractere] = clone
                    p = link[p]

                link[q] = clone
                link[atual] = clone

        total += tamanho[atual] - tamanho[link[atual]]
        ultimo = atual

    return saida

# Entrada de Dados
linhas = sys.stdin.buffer.read().splitlines()

# Saída
resultado = []

for linha in linhas:
    resultado.extend(resolver(linha))

sys.stdout.write("\n".join(resultado) + ("\n" if resultado else ""))
