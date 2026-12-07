# Beecrowd | 1898 - Soma de Propina
# Categoria: Strings | Nível 9 | Assunto: String
# Link: https://judge.beecrowd.com/pt/problems/view/1898


import sys

# Entrada de Dados
entrada = sys.stdin.readline

primeiro = entrada().rstrip("\n")
segundo = entrada().rstrip("\n")

# Desenvolvimento
def limpar(texto):
    return "".join(
        c for c in texto
        if "0" <= c <= "9" or c == "."
    )

valor1 = limpar(primeiro)
valor2 = limpar(segundo)

cpf = "".join(c for c in valor1 if "0" <= c <= "9")[:11]

restante = []
digitos_cpf = 0

for c in valor1:
    if "0" <= c <= "9":
        if digitos_cpf < 11:
            digitos_cpf += 1
        else:
            restante.append(c)
    else:
        restante.append(c)

valor1 = "".join(restante)

def para_centavos(valor):
    if "." in valor:
        inteiro, decimal = valor.split(".", 1)
        decimal = (decimal + "00")[:2]
    else:
        inteiro = valor
        decimal = "00"

    inteiro = inteiro or "0"

    return int(inteiro) * 100 + int(decimal)

total = para_centavos(valor1) + para_centavos(valor2)

reais = total // 100
centavos = total % 100

# Saída
print("cpf", cpf)
print(f"{reais}.{centavos:02d}")
