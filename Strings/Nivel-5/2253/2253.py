# Beecrowd | 2253 - Validador de Senhas
# Categoria: Strings | Nível 5 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/2253

import sys

# ENTRADA
for senha in sys.stdin:

    senha = senha.rstrip('\r\n')

    # DESENVOLVIMENTO
    tamanho_valido = 6 <= len(senha) <= 32

    tem_maiuscula = any('A' <= c <= 'Z' for c in senha)
    tem_minuscula = any('a' <= c <= 'z' for c in senha)
    tem_numero = any('0' <= c <= '9' for c in senha)

    caracteres_validos = all(
        ('A' <= c <= 'Z') or
        ('a' <= c <= 'z') or
        ('0' <= c <= '9')
        for c in senha
    )

    # SAÍDA
    if (tamanho_valido and tem_maiuscula and
        tem_minuscula and tem_numero and caracteres_validos):
        print("Senha valida.")
    else:
        print("Senha invalida.")
