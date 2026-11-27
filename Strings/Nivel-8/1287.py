# Beecrowd | 1287 - Processador Amigável de Inteiros
# Categoria: Strings | Nível 8 | Assunto: Ad Hoc
# Link: https://judge.beecrowd.com/pt/problems/view/1287


import sys

# Entrada de Dados
entrada = sys.stdin

# Desenvolvimento
saida = []

for linha in entrada:
    linha = linha.rstrip("\n")
    numero = []

    valido = True

    for caractere in linha:
        if caractere == "O" or caractere == "o":
            numero.append("0")
        elif caractere == "l":
            numero.append("1")
        elif caractere == " " or caractere == ",":
            continue
        elif "0" <= caractere <= "9":
            numero.append(caractere)
        else:
            valido = False
            break

    if not valido or not numero:
        saida.append("error")
        continue

    valor = int("".join(numero))

    if valor > 2147483647:
        saida.append("error")
    else:
        saida.append(str(valor))

# Saída
sys.stdout.write("\n".join(saida) + ("\n" if saida else ""))
