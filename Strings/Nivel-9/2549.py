# Beecrowd | 2549 - Nomes de Usuários
# Categoria: Strings | Nível 9 | Assunto: Manipulação de strings
# Link: https://judge.beecrowd.com/pt/problems/view/2549


import sys

# Entrada de Dados
entrada = sys.stdin.buffer.readline

# Desenvolvimento
saida = []

while True:
    linha = entrada()

    if not linha:
        break

    n, ano = map(int, linha.split())

    usuarios = set()
    fora_padrao = 0

    for _ in range(n):
        nome = entrada().split()

        usuario = "".join(palavra[:1].decode() for palavra in nome) + str(ano)

        if usuario in usuarios:
            fora_padrao += 1
        else:
            usuarios.add(usuario)

    saida.append(str(fora_padrao))

# Saída
sys.stdout.write("\n".join(saida) + ("\n" if saida else ""))
