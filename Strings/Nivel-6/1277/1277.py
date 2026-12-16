# Beecrowd | 1277 - Pouca Frequência
# Categoria: Strings | Nível 6 | Assunto: Ad Hoc
# Link: https://judge.beecrowd.com/pt/problems/view/1277

# ENTRADA
T = int(input())

# DESENVOLVIMENTO
for _ in range(T):
    N = int(input())
    nomes = input().split()
    frequencias = input().split()

    reprovados = []

    for i in range(N):
        registro = frequencias[i]

        presencas = registro.count('P')
        aulas = registro.count('P') + registro.count('A')

        percentual = presencas / aulas

        if percentual < 0.75:
            reprovados.append(nomes[i])

    # SAÍDA
    print(" ".join(reprovados))
