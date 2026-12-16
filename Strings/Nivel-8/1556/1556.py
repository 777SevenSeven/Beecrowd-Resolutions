# Beecrowd | 1556 - Removendo Letras
# Categoria: Strings | Nível 8 | Assunto: Força Bruta
# Link: https://judge.beecrowd.com/pt/problems/view/1556


import sys

entrada = sys.stdin.buffer.read().splitlines()
saida = []

for linha in entrada:
    palavra = linha.decode().strip()

    if not palavra:
        continue

    subsequencias = {""}

    for caractere in palavra:
        novas = {
            subsequencia + caractere
            for subsequencia in subsequencias
        }

        subsequencias.update(novas)

    subsequencias.remove("")

    resultado = sorted(subsequencias)
    saida.append("\n".join(resultado))

sys.stdout.write("\n\n".join(saida) + "\n\n")
