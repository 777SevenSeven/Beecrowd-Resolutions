# Beecrowd | 1586 - Cabo de Guerra
# Categoria: Strings | Nível 8 | Assunto: Busca Binária
# Link: https://judge.beecrowd.com/pt/problems/view/1586

import sys

dados = sys.stdin.buffer.read().split()
indice = 0
saida = []

# Processamento dos casos
while indice < len(dados):
    n = int(dados[indice])
    indice += 1

    if n == 0:
        break

    nomes = []
    pesos = []

    for _ in range(n):
        nome = dados[indice]
        indice += 1

        nomes.append(nome.decode())
        pesos.append(sum(nome))

    # Soma dos pesos restantes
    sufixo = [0] * (n + 1)

    for i in range(n - 1, -1, -1):
        sufixo[i] = sufixo[i + 1] + pesos[i]

    # Divisão inicial: estudante 0
    time_a = pesos[0]
    time_b = sum(i * pesos[i] for i in range(1, n))
    soma_a = pesos[0]

    resposta = None

    # Procura o estudante que equilibra os times
    for i in range(n):
        if time_a == time_b:
            resposta = nomes[i]
            break

        if i + 1 < n:
            time_a += soma_a + pesos[i + 1]
            soma_a += pesos[i + 1]
            time_b -= sufixo[i + 1]

    if resposta is None:
        resposta = "Impossibilidade de empate."

    saida.append(resposta)

# Saída
sys.stdout.write("\n".join(saida) + "\n")