# Beecrowd | 2097 - Nome para Número
# Categoria: Strings | Nível 7 | Assunto: Matemática
# Link: https://judge.beecrowd.com/pt/problems/view/2097

import sys

valores = {
    "zero": 0,
    "um": 1,
    "uma": 1,
    "dois": 2,
    "duas": 2,
    "tres": 3,
    "quatro": 4,
    "cinco": 5,
    "seis": 6,
    "sete": 7,
    "oito": 8,
    "nove": 9,
    "dez": 10,
    "onze": 11,
    "doze": 12,
    "treze": 13,
    "quatorze": 14,
    "catorze": 14,
    "quinze": 15,
    "dezesseis": 16,
    "dezessete": 17,
    "dezoito": 18,
    "dezenove": 19,
    "vinte": 20,
    "trinta": 30,
    "quarenta": 40,
    "cinquenta": 50,
    "sessenta": 60,
    "setenta": 70,
    "oitenta": 80,
    "noventa": 90,
    "cem": 100,
    "cento": 100,
    "duzentos": 200,
    "trezentos": 300,
    "quatrocentos": 400,
    "quinhentos": 500,
    "seiscentos": 600,
    "setecentos": 700,
    "oitocentos": 800,
    "novecentos": 900
}

escalas = {
    "mil": 1000,
    "milhao": 10**6,
    "milhoes": 10**6,
    "bilhao": 10**9,
    "bilhoes": 10**9,
    "trilhao": 10**12,
    "trilhoes": 10**12
}

def converter(nome):
    total = 0
    grupo = 0

    for palavra in nome.split():
        if palavra == "e":
            continue

        if palavra in valores:
            grupo += valores[palavra]

        elif palavra in escalas:
            escala = escalas[palavra]

            if palavra == "mil" and grupo == 0:
                grupo = 1

            total += grupo * escala
            grupo = 0

    return total + grupo

saida = []

for linha in sys.stdin:
    linha = linha.strip().lower()

    if linha:
        saida.append(str(converter(linha)))

sys.stdout.write("\n".join(saida) + "\n")
