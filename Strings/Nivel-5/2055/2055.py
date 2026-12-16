# Beecrowd | 2055 - Lisp é Melhor que Java, C e C++
# Categoria: Strings | Nível 5 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/2055

import sys

# ENTRADA
entrada = sys.stdin.readline

letras = "ejnqrwxdsyftamcivbkulopghz"
digitos = "01112223334455666777888999"

mapa = dict(zip(letras, digitos))

instancia = 0
saida = []

# DESENVOLVIMENTO
while True:
    linha = entrada()
    if not linha:
        break

    n = int(linha)

    if n == 0:
        break

    instancia += 1

    dicionario = {}

    for _ in range(n):
        palavra = entrada().strip()

        codigo = ''.join(
            mapa[c.lower()]
            for c in palavra
            if c.lower() in mapa
        )

        if codigo:
            dicionario.setdefault(codigo, []).append(palavra)

    for palavras in dicionario.values():
        palavras.sort()

    tamanhos = sorted({len(codigo) for codigo in dicionario})

    t = int(entrada())
    resultados = []

    for _ in range(t):
        telefone = entrada().strip()
        numero = ''.join(c for c in telefone if c.isdigit())
        m = len(numero)

        correspondencias = [[] for _ in range(m)]

        for i in range(m):
            opcoes = correspondencias[i]

            for tamanho in tamanhos:
                fim = i + tamanho

                if fim > m:
                    break

                palavras = dicionario.get(numero[i:fim])

                if palavras:
                    for palavra in palavras:
                        opcoes.append((fim, palavra))

            opcoes.sort(key=lambda x: x[1])

        # Programação dinâmica
        # Estado 0: último elemento não foi um dígito isolado.
        # Estado 1: último elemento foi um dígito isolado.

        dp = [[False, False] for _ in range(m + 1)]
        dp[m] = [True, True]

        for i in range(m - 1, -1, -1):
            opcoes = correspondencias[i]

            if opcoes:
                possivel = any(
                    dp[fim][0] for fim, _ in opcoes
                )
                dp[i][0] = possivel
                dp[i][1] = possivel
            else:
                dp[i][0] = dp[i + 1][1]

        # Geração das respostas
        if dp[0][0]:
            partes = []

            def gerar(pos, digito_anterior):
                if pos == m:
                    resultados.append(
                        telefone + ': ' + ' '.join(partes)
                    )
                    return

                opcoes = correspondencias[pos]

                if opcoes:
                    for fim, palavra in opcoes:
                        if dp[fim][0]:
                            partes.append(palavra)
                            gerar(fim, False)
                            partes.pop()

                elif not digito_anterior and dp[pos + 1][1]:
                    partes.append(numero[pos])
                    gerar(pos + 1, True)
                    partes.pop()

            gerar(0, False)

    # SAÍDA
    saida.append(f"Instancia {instancia}")
    saida.extend(resultados)
    saida.append("")

while saida and saida[-1] == "":
    saida.pop()

sys.stdout.write('\n'.join(saida) + '\n')