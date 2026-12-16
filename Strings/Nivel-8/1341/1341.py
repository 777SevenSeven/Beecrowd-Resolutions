# Beecrowd | 1341 - Crianças em uma Grade
# Categoria: Strings | Nível 8 | Assunto: Strings; Maior Subsequência…
# Link: https://judge.beecrowd.com/pt/problems/view/1341


import sys

def construir_caminho(grid, x, y, passos):
    caminho = bytearray()
    caminho.append(grid[x][y])

    for movimento in passos:
        if movimento == 78:
            x -= 1
        elif movimento == 83:
            x += 1
        elif movimento == 69:
            y += 1
        else:
            y -= 1

        caminho.append(grid[x][y])

    return caminho


def lcs_bitmask(a, b):
    mascaras = [0] * 128

    for i, caractere in enumerate(b):
        mascaras[caractere] |= 1 << i

    estado = 0

    for caractere in a:
        x = mascaras[caractere] | estado
        y = (estado << 1) | 1
        estado = x & ~(x - y)

    return estado.bit_count()


dados = iter(sys.stdin.buffer.read().split())

t = int(next(dados))
saida = []

for caso in range(1, t + 1):
    h = int(next(dados))
    w = int(next(dados))

    grid = [next(dados) for _ in range(h)]

    n = int(next(dados))
    xa = int(next(dados))
    ya = int(next(dados))

    passos_a = next(dados) if n > 0 else b''

    m = int(next(dados))
    xb = int(next(dados))
    yb = int(next(dados))

    passos_b = next(dados) if m > 0 else b''

    caminho_a = construir_caminho(
        grid, xa - 1, ya - 1, passos_a
    )

    caminho_b = construir_caminho(
        grid, xb - 1, yb - 1, passos_b
    )

    comum = lcs_bitmask(caminho_a, caminho_b)

    removidos_a = len(caminho_a) - comum
    removidos_b = len(caminho_b) - comum

    saida.append(
        f"Case {caso}: {removidos_a} {removidos_b}"
    )

sys.stdout.write("\n".join(saida) + "\n")
