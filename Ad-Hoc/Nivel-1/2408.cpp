/*
 * Beecrowd | 2408 - Vice-Campeão
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2408
 */

/******************************************************************************
A OBI (Organização de Bocha Internacional) é responsável por organizar a competição mundial de bocha.
Infelizmente esse esporte não é muito popular, e numa tentativa de aumentar a sua popularidade, ficou decidido que seriam chamados, para a Grande Final Mundial,
o campeão e o vice-campeão de cada sede nacional, ao invés de apenas o primeiro lugar.

Tumbólia é um país pequeno que já havia realizado a sua competição nacional quando a nova regra foi instituída,
e o comitê local não armazenou quem foi o segundo classificado. Felizmente eles armazenaram a pontuação de todos competidores – que foram apenas três,
devido ao tamanho diminuto do país. Sabe-se também que as pontuações de todos jogadores foram diferentes, de forma que não ocorreu empate entre nenhum deles.

Resta agora descobrir quem foi o vice-campeão e para isso o comitê precisa de ajuda.

Entrada
A primeira e única linha da entrada consiste de três inteiros separados por espaços, A, B e C (1 ≤ A, B, C ≤ 100), as pontuações dos 3 competidores.

Saída
Imprima uma única linha na saída, contendo apenas um número inteiro, a pontuação do vice-campeão.

Exemplos de Entrada	Exemplos de Saída
4 5 6

                        5

10 5 9

                        9
*******************************************************************************/
#include <iostream>
#include <algorithm>
using namespace std;

int main()
{
    //Variaveis
    int A = 0, B = 0, C = 0, maior = 0, menor = 0;
    
    //Entrada
    cin >> A >> B >> C;
    
    //Desenvolvimento
    maior = max({A, B, C});
    menor = min({A, B, C});
    
    //Saida
    if(A != maior && A != menor) {
        cout << A << endl;
    }
    else if(B != maior && B != menor) {
        cout << B << endl;
    }
    else {
        cout << C << endl;
    }

    return 0;
}