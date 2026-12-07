/*
 * Beecrowd | 2414 - Desafio do Maior Número
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Seleção
 * Link: https://judge.beecrowd.com/pt/problems/view/2414
 */

/******************************************************************************
Leonardo é um garoto muito criativo. Ele adora criar desafios para seus colegas da escola.
Seu último desafio é o seguinte:
diversos números são ditos em voz alta, quando o número 0 (zero) é dito então o desafio termina e seus colegas devem dizer imediatamente qual foi o maior número.
Leonardo tem muita dificuldade de verificar se a resposta dada pelos colegas é correta ou não, pois a sequência de números costuma ser longa.
Por este motivo, ele resolveu pedir sua ajuda.

Sua tarefa é escrever um programa que dada uma sequência de números inteiros positivos terminada por 0 (zero), imprime o maior número da sequência.

Entrada
A entrada é dada em uma única linha contendo uma sequência de números inteiros positivos. O último número da linha é 0 (zero), (1 ≤ tamanho da sequência ≤ 100 , 1 ≤ número da sequência ≤ 1000).

Saída
Seu programa deve imprimir o maior número dentre os números da entrada.

Exemplos de Entrada	Exemplos de Saída
10 30 20 5 0

                        30

99 1000 55 1 2 9 0

                        1000
*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int N = -1, maior = 0;
    
    //Entrada
    cin >> maior;
    while(N != 0) {
        cin >> N;
        
        //Desenvolvimento
        if(N > maior) {
            maior = N;
        }
    }
    
    //Saida
    cout << maior << endl;

    return 0;
}