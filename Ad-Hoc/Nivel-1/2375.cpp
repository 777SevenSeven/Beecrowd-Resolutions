/*
 * Beecrowd | 2375 - Sedex
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2375
 */

/******************************************************************************
A Copa do Mundo de 2010 será realizada na áfrica do Sul.
Bolas de futebol são muito fáceis de transportar, já que elas saem das fábricas vazias e só são enchidas somente pelas lojas ou pelos consumidores finais.

Infelizmente o mesmo não pode ser dito das bolas de boliche.
Como elas são completamente sólidas, elas só podem ser transportadas embaladas uma a uma, em caixas separadas.

A SBC - Só Boliche Cascavel - é uma fábrica de bolas de boliche que trabalha somente através de encomendas e envia todas as bolas por SEDEX.
Como as bolas têm tamanhos diferentes, a SBC tem vários tamanhos de caixas diferentes para transportá-las.

Escreva um programa que, dado o diâmetro de uma bola e as 3 dimensões de uma caixa (altura, largura e profundidade),
diz se a bola de boliche cabe dentro da caixa ou não.

Entrada
A primeira linha da entrada contém um inteiro N (1 ≤ N ≤ 10.000) que indica o diâmetro da bola de boliche.
A segunda linha da entrada contém 3 números inteiros separados por um espaço cada: a altura A (1 ≤ A ≤ 10.000),
seguida da largura L (1 ≤ L ≤ 10.000) e da profundidade P (1 ≤ P ≤ 10.000).

Saída
Seu programa deve imprimir uma única linha, contendo a letra 'S' caso a bola de boliche caiba dentro da caixa ou 'N' caso contrário.

Exemplos de Entrada	Exemplos de Saída
3

2 3 5

                        N

5

5 5 5

                        S

9

15 9 10

                        S
*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int diametroBola = 0, altura = 0, largura = 0, profundidade = 0;
    
    //Entrada
    cin >> diametroBola;
    cin >> altura >> largura >> profundidade;
    
    //Desenvolvimento e Saida
    if(altura >= diametroBola && largura >= diametroBola && profundidade >= diametroBola) {
        cout << 'S' << endl;
    } else {
        cout << 'N' << endl;
    }
    
    return 0;
}