# Beecrowd | 3180 - Roubo de Código
# Categoria: Strings | Nível 6 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/3180

import sys

# ENTRADA
linhas = sys.stdin.buffer.read().splitlines()
pos = 0

MOD1 = 1_000_000_007
MOD2 = 1_000_000_009
BASE1 = 911_382_323
BASE2 = 972_663_749

respostas = []

while pos < len(linhas):
    N = int(linhas[pos])
    pos += 1

    fragmentos = []
    identificadores = {}

    def normalizar(linha):
        return b' '.join(linha.split())

    def obter_id(linha):
        if linha not in identificadores:
            identificadores[linha] = len(identificadores) + 1
        return identificadores[linha]

    # DESENVOLVIMENTO
    # Leitura e normalização dos fragmentos.
    for _ in range(N):
        nome = linhas[pos].decode()
        pos += 1

        codigo = []

        while linhas[pos] != b'***END***':
            linha = normalizar(linhas[pos])
            pos += 1

            if linha:
                codigo.append(obter_id(linha))

        pos += 1
        fragmentos.append((nome, codigo))

    # Leitura e normalização do código consultado.
    consulta = []

    while linhas[pos] != b'***END***':
        linha = normalizar(linhas[pos])
        pos += 1

        if linha:
            consulta.append(obter_id(linha))

    pos += 1

    # Calcula os hashes de todas as sequências de tamanho k.
    def criar_hashes(sequencia, k, p1, p2):
        hashes = set()

        if len(sequencia) < k:
            return hashes

        h1 = 0
        h2 = 0

        for i in range(k):
            valor = sequencia[i]
            h1 = (h1 * BASE1 + valor) % MOD1
            h2 = (h2 * BASE2 + valor) % MOD2

        hashes.add((h1 << 30) | h2)

        for i in range(k, len(sequencia)):
            antigo = sequencia[i - k]
            novo = sequencia[i]

            h1 = ((h1 - antigo * p1) * BASE1 + novo) % MOD1
            h2 = ((h2 - antigo * p2) * BASE2 + novo) % MOD2

            hashes.add((h1 << 30) | h2)

        return hashes

    # Verifica se uma sequência possui alguma correspondência.
    def existe_correspondencia(sequencia, hashes, k, p1, p2):
        if len(sequencia) < k:
            return False

        h1 = 0
        h2 = 0

        for i in range(k):
            valor = sequencia[i]
            h1 = (h1 * BASE1 + valor) % MOD1
            h2 = (h2 * BASE2 + valor) % MOD2

        if ((h1 << 30) | h2) in hashes:
            return True

        for i in range(k, len(sequencia)):
            antigo = sequencia[i - k]
            novo = sequencia[i]

            h1 = ((h1 - antigo * p1) * BASE1 + novo) % MOD1
            h2 = ((h2 - antigo * p2) * BASE2 + novo) % MOD2

            if ((h1 << 30) | h2) in hashes:
                return True

        return False

    # Busca binária pelo maior tamanho de sequência comum.
    maior_fragmento = max(
        (len(codigo) for _, codigo in fragmentos),
        default=0
    )

    inicio = 0
    fim = min(len(consulta), maior_fragmento)

    while inicio < fim:
        meio = (inicio + fim + 1) // 2

        p1 = pow(BASE1, meio - 1, MOD1)
        p2 = pow(BASE2, meio - 1, MOD2)

        hashes = criar_hashes(consulta, meio, p1, p2)

        encontrou = False

        for _, codigo in fragmentos:
            if existe_correspondencia(
                codigo, hashes, meio, p1, p2
            ):
                encontrou = True
                break

        if encontrou:
            inicio = meio
        else:
            fim = meio - 1

    # Identifica todos os fragmentos que atingiram o máximo.
    melhor = inicio

    if melhor == 0:
        respostas.append("0")
    else:
        p1 = pow(BASE1, melhor - 1, MOD1)
        p2 = pow(BASE2, melhor - 1, MOD2)

        hashes = criar_hashes(consulta, melhor, p1, p2)

        nomes = []

        for nome, codigo in fragmentos:
            if existe_correspondencia(
                codigo, hashes, melhor, p1, p2
            ):
                nomes.append(nome)

        respostas.append(
            str(melhor) + " " + " ".join(nomes)
        )

# SAÍDA
sys.stdout.write("\n".join(respostas) + "\n")