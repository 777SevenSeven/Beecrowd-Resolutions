# Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
# Categoria: Strings | Nível 10
# Link: https://judge.beecrowd.com/pt/problems/view/1503

import sys

MOD1 = 1000000007
MOD2 = 1000000009
BASE = 911382323


def manacher(s):
    n = len(s)

    # Palíndromos ímpares
    d1 = [0] * n
    esquerda = 0
    direita = -1

    for i in range(n):
        k = 1 if i > direita else min(
            d1[esquerda + direita - i],
            direita - i + 1
        )

        while i - k >= 0 and i + k < n and s[i - k] == s[i + k]:
            k += 1

        d1[i] = k

        if i + k - 1 > direita:
            esquerda = i - k + 1
            direita = i + k - 1

    # Palíndromos pares
    d2 = [0] * n
    esquerda = 0
    direita = -1

    for i in range(n):
        k = 0 if i > direita else min(
            d2[esquerda + direita - i + 1],
            direita - i + 1
        )

        while i - k - 1 >= 0 and i + k < n and s[i - k - 1] == s[i + k]:
            k += 1

        d2[i] = k

        if i + k - 1 > direita:
            esquerda = i - k
            direita = i + k - 1

    return d1, d2


def resolver(strings):
    strings.sort(key=len)

    base = strings[0]
    m = len(base)
    n = len(strings)

    d1, d2 = manacher(base)

    # Hashes prefixados
    prefixos1 = []
    prefixos2 = []

    for s in strings:
        h1 = [0]
        h2 = [0]

        for c in s:
            valor = ord(c) - 96

            h1.append((h1[-1] * BASE + valor) % MOD1)
            h2.append((h2[-1] * BASE + valor) % MOD2)

        prefixos1.append(h1)
        prefixos2.append(h2)

    # Potências
    pot1 = [1] * (m + 1)
    pot2 = [1] * (m + 1)

    for i in range(1, m + 1):
        pot1[i] = pot1[i - 1] * BASE % MOD1
        pot2[i] = pot2[i - 1] * BASE % MOD2

    def existe(L):
        candidatos = set()

        # Encontrar palíndromos na string base
        if L % 2:
            raio = L // 2 + 1

            for inicio in range(m - L + 1):
                centro = inicio + L // 2

                if d1[centro] < raio:
                    continue

                h1 = (
                    prefixos1[0][inicio + L]
                    - prefixos1[0][inicio] * pot1[L]
                ) % MOD1

                h2 = (
                    prefixos2[0][inicio + L]
                    - prefixos2[0][inicio] * pot2[L]
                ) % MOD2

                candidatos.add(h1 * MOD2 + h2)

        else:
            raio = L // 2

            for inicio in range(m - L + 1):
                centro = inicio + raio

                if d2[centro] < raio:
                    continue

                h1 = (
                    prefixos1[0][inicio + L]
                    - prefixos1[0][inicio] * pot1[L]
                ) % MOD1

                h2 = (
                    prefixos2[0][inicio + L]
                    - prefixos2[0][inicio] * pot2[L]
                ) % MOD2

                candidatos.add(h1 * MOD2 + h2)

        if not candidatos:
            return False

        # Verificar candidatos nas demais mensagens
        for indice in range(1, n):
            s = strings[indice]
            tamanho = len(s)

            if tamanho < L:
                return False

            p1 = prefixos1[indice]
            p2 = prefixos2[indice]

            h1 = (p1[L] - p1[0] * pot1[L]) % MOD1
            h2 = (p2[L] - p2[0] * pot2[L]) % MOD2

            encontrados = set()

            if h1 * MOD2 + h2 in candidatos:
                encontrados.add(h1 * MOD2 + h2)

            pow1 = pot1[L - 1]
            pow2 = pot2[L - 1]

            for inicio in range(1, tamanho - L + 1):
                valor_saida = ord(s[inicio - 1]) - 96
                valor_entrada = ord(s[inicio + L - 1]) - 96

                h1 = ((h1 - valor_saida * pow1) * BASE + valor_entrada) % MOD1
                h2 = ((h2 - valor_saida * pow2) * BASE + valor_entrada) % MOD2

                chave = h1 * MOD2 + h2

                if chave in candidatos:
                    encontrados.add(chave)

                    if len(encontrados) == len(candidatos):
                        break

            candidatos.intersection_update(encontrados)

            if not candidatos:
                return False

        return True

    # Busca binária para tamanhos ímpares
    melhor_impar = 0
    esquerda = 0
    direita = (m - 1) // 2
    
    while esquerda <= direita:
        meio = (esquerda + direita) // 2
        tamanho = 2 * meio + 1
    
        if existe(tamanho):
            melhor_impar = tamanho
            esquerda = meio + 1
        else:
            direita = meio - 1

    # Busca binária para tamanhos pares
    melhor_par = 0
    esquerda = 1
    direita = m // 2

    while esquerda <= direita:
        meio = (esquerda + direita) // 2
        tamanho = 2 * meio

        if existe(tamanho):
            melhor_par = tamanho
            esquerda = meio + 1
        else:
            direita = meio - 1

    return max(melhor_impar, melhor_par)


# Entrada de Dados
dados = sys.stdin.buffer.read().split()
posicao = 0
saida = []

while posicao < len(dados):
    n = int(dados[posicao])
    posicao += 1

    strings = [
        dados[posicao + i].decode()
        for i in range(n)
    ]

    posicao += n

    # Desenvolvimento
    saida.append(str(resolver(strings)))

# Saída
sys.stdout.write("\n".join(saida) + "\n")
