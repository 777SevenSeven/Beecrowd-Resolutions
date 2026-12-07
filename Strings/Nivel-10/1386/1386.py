# Beecrowd | 1386 - Códigos Ambíguos
# Categoria: Strings | Nível 10 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/1386

import sys
import heapq

def resolver(palavras):
    distancias = {}
    fila = []

    n = len(palavras)

    for i in range(n):
        a = palavras[i]

        for j in range(n):
            if i == j:
                continue

            b = palavras[j]

            if b.startswith(a):
                resto = b[len(a):]

                if resto:
                    distancia = len(a)

                    if distancia < distancias.get(resto, float('inf')):
                        distancias[resto] = distancia
                        heapq.heappush(fila, (distancia, resto))

    melhor = float('inf')

    while fila:
        distancia, resto = heapq.heappop(fila)

        if distancia != distancias[resto]:
            continue

        if distancia >= melhor:
            break

        for palavra in palavras:
            if resto == palavra:
                melhor = min(melhor, distancia + len(resto))

            elif palavra.startswith(resto):
                novo_resto = palavra[len(resto):]
                nova_distancia = distancia + len(resto)

                if nova_distancia < distancias.get(novo_resto, float('inf')):
                    distancias[novo_resto] = nova_distancia
                    heapq.heappush(fila, (nova_distancia, novo_resto))

            elif resto.startswith(palavra):
                novo_resto = resto[len(palavra):]
                nova_distancia = distancia + len(palavra)

                if nova_distancia < distancias.get(novo_resto, float('inf')):
                    distancias[novo_resto] = nova_distancia
                    heapq.heappush(fila, (nova_distancia, novo_resto))

    return -1 if melhor == float('inf') else melhor


# Entrada de Dados
dados = sys.stdin.read().split()
indice = 0
resultados = []

while indice < len(dados):
    n = int(dados[indice])
    indice += 1

    if n == 0:
        break

    palavras = dados[indice:indice + n]
    indice += n

    resultados.append(str(resolver(palavras)))

# Saída
sys.stdout.write('\n'.join(resultados) + '\n')