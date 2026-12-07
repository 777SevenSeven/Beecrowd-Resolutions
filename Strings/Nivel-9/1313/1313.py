# Beecrowd | 1313 - Dicionário Portuñol
# Categoria: Strings | Nível 9 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/1313

import sys

# Entrada de Dados
entrada = sys.stdin.buffer.readline
saida = []

# Desenvolvimento
while True:
    linha = entrada()

    if not linha:
        break

    p, s = map(int, linha.split())

    if p == 0 and s == 0:
        break

    trie_prefixos = [{}]
    trie_sufixos = [{}]

    inicio = [0] * 26

    for _ in range(p):
        palavra = entrada().strip()
        no = 0

        for c in palavra:
            if c not in trie_prefixos[no]:
                trie_prefixos[no][c] = len(trie_prefixos)
                trie_prefixos.append({})

            no = trie_prefixos[no][c]

    for _ in range(s):
        palavra = entrada().strip()
        no = 0
        profundidade = 0

        for c in reversed(palavra):
            if c not in trie_sufixos[no]:
                trie_sufixos[no][c] = len(trie_sufixos)
                trie_sufixos.append({})

                profundidade += 1

                if profundidade >= 2:
                    inicio[c - 97] += 1
            else:
                no = trie_sufixos[no][c]
                profundidade += 1
                continue

            no = trie_sufixos[no][c]

    quantidade_sufixos = len(trie_sufixos) - 1
    resposta = 0

    pilha = [(0, 0)]

    while pilha:
        no, profundidade = pilha.pop()

        if profundidade > 0:
            resposta += quantidade_sufixos

        for c, filho in trie_prefixos[no].items():
            if profundidade > 0:
                resposta -= inicio[c - 97]

            pilha.append((filho, profundidade + 1))

    saida.append(str(resposta))

# Saída
sys.stdout.write("\n".join(saida) + "\n")
