# Beecrowd | 3103 - Número da Sorte
# Categoria: Strings | Nível 7 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/3103

# ENTRADA
T = int(input())

# DESENVOLVIMENTO
for _ in range(T):
    N = input().strip()

    digitos = sorted(N)

    primeiro = next(d for d in digitos if d != '0')

    digitos.remove(primeiro)

    numero = primeiro + ''.join(digitos)

    # SAÍDA
    print(numero)
