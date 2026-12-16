# Beecrowd | 1456 - Brainfuck
# Categoria: Strings | Nível 8 | Assunto: String, Ad-Hoc
# Link: https://judge.beecrowd.com/pt/problems/view/1456


import sys

entrada = sys.stdin.buffer.read().splitlines()

t = int(entrada[0])
indice = 1
saida = bytearray()

for instancia in range(1, t + 1):
    while indice < len(entrada) and not entrada[indice].strip():
        indice += 1

    dados = entrada[indice].rstrip(b"\r\n")
    programa = entrada[indice + 1].rstrip(b"\r\n")
    indice += 2

    memoria = bytearray(30000)
    ponteiro = 0
    pos_dados = 0
    ip = 0

    saltos = [-1] * len(programa)
    pilha = []

    for i, comando in enumerate(programa):
        if comando == 91:
            pilha.append(i)
        elif comando == 93:
            inicio = pilha.pop()
            saltos[inicio] = i
            saltos[i] = inicio

    saida.extend(f"Instancia {instancia}\n".encode())

    while ip < len(programa):
        comando = programa[ip]

        if comando == 62:
            ponteiro = (ponteiro + 1) % 30000

        elif comando == 60:
            ponteiro = (ponteiro - 1) % 30000

        elif comando == 43:
            memoria[ponteiro] = (memoria[ponteiro] + 1) % 256

        elif comando == 45:
            memoria[ponteiro] = (memoria[ponteiro] - 1) % 256

        elif comando == 46:
            saida.append(memoria[ponteiro])

        elif comando == 44:
            if pos_dados < len(dados):
                memoria[ponteiro] = dados[pos_dados]
                pos_dados += 1
            else:
                memoria[ponteiro] = 0

        elif comando == 91:
            if memoria[ponteiro] == 0:
                ip = saltos[ip]

        elif comando == 93:
            if memoria[ponteiro] != 0:
                ip = saltos[ip]

        elif comando == 35:
            saida.extend(memoria[:10])

        ip += 1

    saida.extend(b"\n\n")

sys.stdout.buffer.write(saida)
