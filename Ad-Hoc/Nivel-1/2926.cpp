/*
 * Beecrowd | 2926 - Então é Natal!
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2926
 */

/******************************************************************************
Você sempre fica tão animado nesta época do ano que adora falar sobre isso o tempo todo! Neste ano, você tem gritado aos quatro ventos:
Então é natal!! Colocando toda essa felicidade pra fora, você montou novamente um programa neste ano que, colocando um índice I de felicidade,
seu grito de "Então é Natal!" é cada vez mais animado!

Entrada
A entrada é composta por um inteiro I (1 < I ≤ 104) que representa o seu índice de felicidade.

Saída
A saída é composta pela frase "Entao eh Natal!", sendo repetidas I vezes as letras a da frase. Uma quebra de linha é necessária após a impressão da frase.

Exemplo de Entrada	Exemplo de Saída
5
                    Entaaaaao eh Naaaaataaaaal!
*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int indiceFelicidade = 0;
    
    //Entrada
    cin >> indiceFelicidade;
    
    //Saida
    cout << "Ent";
    for(int i = 0; i < indiceFelicidade; i++) {
        cout << 'a';
    }
    
    cout << "o eh N";
    for(int i = 0; i < indiceFelicidade; i++) {
        cout << 'a';
    }
    
    cout << "t";
    for(int i = 0; i < indiceFelicidade; i++) {
        cout << 'a';
    }
    
    cout << "l!" << endl;

    return 0;
}