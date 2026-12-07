# Beecrowd | 2093 - Fuja para Escapar
# Categoria: Strings | Nível 10 | Assunto: Strings
# Link: https://judge.beecrowd.com/pt/problems/view/2093


import sys

# Entrada de Dados
s = sys.stdin.buffer.readline().strip()
n = len(s)

# Desenvolvimento
resposta = 1

for k in range(1, n + 1):
    quantidade = 1 << k
    janelas = n - k + 1

    if quantidade > janelas:
        resposta = k
        break

    mascara = quantidade - 1
    vistos = bytearray(quantidade)
    distintos = 0
    valor = 0

    for i, caractere in enumerate(s):
        valor = ((valor << 1) | (caractere - 48)) & mascara

        if i >= k - 1 and vistos[valor] == 0:
            vistos[valor] = 1
            distintos += 1

            if distintos == quantidade:
                break

    if distintos < quantidade:
        resposta = k
        break

# Saída
print(resposta)
