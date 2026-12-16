# Beecrowd | 1284 - Digitando no Telefone Celular
# Categoria: Strings | Nível 6 | Assunto: Árvore de Sufixo
# Link: https://judge.beecrowd.com/pt/problems/view/1284


import sys

# ENTRADA
dados = sys.stdin.buffer.read().split()
pos = 0
resultados = []

while pos < len(dados):
    N = int(dados[pos])
    pos += 1

    palavras = dados[pos:pos + N]
    pos += N

    palavras.sort()

    # DESENVOLVIMENTO
    total = N  # A primeira letra sempre precisa ser digitada.

    pilha = [(0, N, 0)]

    while pilha:
        inicio, fim, profundidade = pilha.pop()

        # Palavras que terminam exatamente neste prefixo.
        terminal = inicio

        while terminal < fim and len(palavras[terminal]) == profundidade:
            terminal += 1

        # Separa os grupos pela próxima letra.
        grupos = []
        i = terminal

        while i < fim:
            letra = palavras[i][profundidade]
            j = i + 1

            while j < fim and palavras[j][profundidade] == letra:
                j += 1

            grupos.append((i, j))
            i = j

        # Precisa digitar a próxima letra se:
        # 1. O prefixo já é uma palavra; ou
        # 2. Existem várias letras possíveis.
        if profundidade > 0 and (
            terminal > inicio or len(grupos) > 1
        ):
            total += fim - terminal

        for a, b in grupos:
            pilha.append((a, b, profundidade + 1))

    # SAÍDA
    resultados.append(f"{total / N:.2f}")

sys.stdout.write("\n".join(resultados) + "\n")
