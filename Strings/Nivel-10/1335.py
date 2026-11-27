# Beecrowd | 1335 - Recuperação de Arquivos
# Categoria: Strings | Nível 10 | Assunto: Ad Hoc
# Link: https://judge.beecrowd.com/pt/problems/view/1335

import sys
import gc
from array import array


def resolver(arquivos):
    quantidade_arquivos = len(arquivos)

    # Desenvolvimento
    alfabeto = 27
    separador = 26

    transicoes = array('i', [0]) * alfabeto
    comprimento = array('i', [0])
    sufixo = array('i', [-1])
    ocorrencias = array('Q', [0])

    linha_vazia = array('i', [0]) * alfabeto

    quantidade_nos = 1
    ultimo = 0
    tamanho_total = 0

    def adicionar_caractere(caractere):
        nonlocal quantidade_nos, ultimo

        atual = quantidade_nos
        quantidade_nos += 1

        comprimento.append(comprimento[ultimo] + 1)
        sufixo.append(0)
        ocorrencias.append(0)
        transicoes.extend(linha_vazia)

        p = ultimo
        indice = p * alfabeto + caractere

        while p != -1 and transicoes[indice] == 0:
            transicoes[indice] = atual
            p = sufixo[p]

            if p != -1:
                indice = p * alfabeto + caractere

        if p == -1:
            sufixo[atual] = 0
        else:
            q = transicoes[indice]

            if comprimento[p] + 1 == comprimento[q]:
                sufixo[atual] = q
            else:
                clone = quantidade_nos
                quantidade_nos += 1

                comprimento.append(comprimento[p] + 1)
                sufixo.append(sufixo[q])
                ocorrencias.append(0)

                inicio_q = q * alfabeto
                transicoes.extend(
                    transicoes[inicio_q:inicio_q + alfabeto]
                )

                while p != -1:
                    indice = p * alfabeto + caractere

                    if transicoes[indice] != q:
                        break

                    transicoes[indice] = clone
                    p = sufixo[p]

                sufixo[q] = clone
                sufixo[atual] = clone

        ultimo = atual

    # Construção do Suffix Automaton
    for arquivo in arquivos:
        for caractere in arquivo:
            adicionar_caractere(caractere - 97)

            tamanho_total += 1

        adicionar_caractere(separador)
        tamanho_total += 1

    # Identificação dos arquivos que contêm cada substring
    for indice_arquivo, arquivo in enumerate(arquivos):
        bit = 1 << indice_arquivo
        estado = 0

        for caractere in arquivo:
            estado = transicoes[
                estado * alfabeto + caractere - 97
            ]

            ocorrencias[estado] |= bit

    # Ordenação dos estados por comprimento
    contagem = array('i', [0]) * (tamanho_total + 1)

    for estado in range(1, quantidade_nos):
        contagem[comprimento[estado]] += 1

    for tamanho in range(1, tamanho_total + 1):
        contagem[tamanho] += contagem[tamanho - 1]

    ordem = array('i', [0]) * quantidade_nos

    for estado in range(quantidade_nos - 1, 0, -1):
        tamanho = comprimento[estado]
        contagem[tamanho] -= 1
        ordem[contagem[tamanho]] = estado

    # Propagação das máscaras pelos links de sufixo
    for indice in range(quantidade_nos - 1, -1, -1):
        estado = ordem[indice]
        pai = sufixo[estado]

        if pai != -1:
            ocorrencias[pai] |= ocorrencias[estado]

    # Liberação da estrutura antes de contar as máscaras
    del transicoes
    del comprimento
    del sufixo
    del ordem
    del contagem
    del linha_vazia
    del arquivos

    gc.collect()

    # Contagem de máscaras distintas
    mascaras_unicas = set()

    for estado in range(1, quantidade_nos):
        mascara = ocorrencias[estado]

        if mascara:
            mascaras_unicas.add(mascara)

    return len(mascaras_unicas)


def main():
    # Entrada de Dados
    dados = sys.stdin.buffer.read().split()
    indice = 0
    resultados = []

    # Desenvolvimento
    while indice < len(dados):
        quantidade = int(dados[indice])
        indice += 1

        if quantidade == 0:
            break

        arquivos = dados[indice:indice + quantidade]
        indice += quantidade

        resultados.append(str(resolver(arquivos)))

    # Saída
    if resultados:
        sys.stdout.write('\n'.join(resultados) + '\n')


if __name__ == "__main__":
    main()
