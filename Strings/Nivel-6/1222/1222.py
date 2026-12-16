# Beecrowd | 1222 - Concurso de Contos
# Categoria: Strings | Nível 6 | Assunto: String, Ad Hoc, Método Gulo…
# Link: https://judge.beecrowd.com/pt/problems/view/1222

# ENTRADA
import sys

dados = sys.stdin.read().splitlines()
i = 0

# DESENVOLVIMENTO
while i < len(dados):
    N, L, C = map(int, dados[i].split())
    palavras = dados[i + 1].split()

    i += 2

    linhas = 1
    paginas = 1
    caracteres = 0

    for palavra in palavras:
        tamanho = len(palavra)

        if caracteres == 0:
            caracteres = tamanho

        elif caracteres + 1 + tamanho <= C:
            caracteres += 1 + tamanho

        else:
            linhas += 1
            caracteres = tamanho

            if linhas > L:
                paginas += 1
                linhas = 1

    # SAÍDA
    print(paginas)
