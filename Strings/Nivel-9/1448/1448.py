# Beecrowd | 1448 - Telefone Sem Fio
# Categoria: Strings | Nível 9 | Assunto: Contadores
# Link: https://judge.beecrowd.com/pt/problems/view/1448


import sys

# Entrada de Dados
entrada = sys.stdin.readline

t = int(entrada())

# Desenvolvimento
saida = []

for instancia in range(1, t + 1):
    original = entrada().rstrip("\n")
    time1 = entrada().rstrip("\n")
    time2 = entrada().rstrip("\n")

    acertos1 = 0
    acertos2 = 0
    desempate = 0

    for i in range(len(original)):
        certo1 = original[i] == time1[i]
        certo2 = original[i] == time2[i]

        if certo1:
            acertos1 += 1

        if certo2:
            acertos2 += 1

        if desempate == 0 and certo1 != certo2:
            desempate = 1 if certo1 else 2

    if acertos1 > acertos2:
        vencedor = "time 1"
    elif acertos2 > acertos1:
        vencedor = "time 2"
    elif desempate == 1:
        vencedor = "time 1"
    elif desempate == 2:
        vencedor = "time 2"
    else:
        vencedor = "empate"

    saida.append(f"Instancia {instancia}\n{vencedor}")

# Saída
sys.stdout.write("\n\n".join(saida) + "\n\n")
