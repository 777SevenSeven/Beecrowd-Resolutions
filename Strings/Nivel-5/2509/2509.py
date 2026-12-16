# Beecrowd | 2509 - Editor Latex
# Categoria: Strings | Nível 5
# Link: https://judge.beecrowd.com/pt/problems/view/2509

import sys

sys.setrecursionlimit(5000)

# DESENVOLVIMENTO
def validar(expressao):
    n = len(expressao)
    pos = 0

    def consumir(texto):
        nonlocal pos

        if expressao.startswith(texto, pos):
            pos += len(texto)
            return True

        return False

    def abrir_chave():
        return consumir('{')

    def fechar_chave():
        return consumir('}')

    def ler_no():
        nonlocal pos

        if not consumir(r'\Tcircle'):
            return False

        if not abrir_chave():
            return False

        if pos >= n or not ('A' <= expressao[pos] <= 'Z'):
            return False

        pos += 1

        return fechar_chave()

    def ler_filho():
        if expressao.startswith(r'\pstree', pos):
            return ler_arvore()

        return ler_no()

    def ler_arvore():
        if not consumir(r'\pstree'):
            return False

        # Primeiro argumento: exatamente um nó raiz.
        if not abrir_chave():
            return False

        if not ler_no():
            return False

        if not fechar_chave():
            return False

        # Segundo argumento: exatamente dois filhos.
        if not abrir_chave():
            return False

        if not ler_filho():
            return False

        if not ler_filho():
            return False

        if not fechar_chave():
            return False

        return True

    if not ler_arvore():
        return False

    return pos == n


# ENTRADA
for linha in sys.stdin:
    expressao = linha.rstrip('\r\n')

    # SAÍDA
    print("SIM" if validar(expressao) else "NAO")