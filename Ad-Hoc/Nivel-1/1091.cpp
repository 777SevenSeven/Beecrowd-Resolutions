/*
 * Beecrowd | 1091 - Divisão da Nlogônia
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Ad hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1091
 */

/******************************************************************************

Depois de séculos de escaramuças entre os quatro povos habitantes da Nlogônia, e de dezenas de anos de negociações envolvendo diplomatas,
políticos e as forças armadas de todas as partes interessadas, com a intermediação da ONU, OTAN, G7 e SBC,
foi finalmente decidida e aceita por todos a maneira de dividir o país em quatro territórios independentes.

Ficou decidido que um ponto, denominado ponto divisor, cujas coordenadas foram estabelecidas nas negociações, definiria a divisão do país,
da seguinte maneira.
Duas linhas, ambas contendo o ponto divisor, uma na direção norte-sul e uma na direção leste-oeste, seriam traçadas no mapa, dividindo o país em quatro novos países.
Iniciando no quadrante mais ao norte e mais ao oeste, em sentido horário, os novos países seriam chamados de Nlogônia do Noroeste,
Nlogônia do Nordeste, Nlogônia do Sudeste e Nlogônia do Sudoeste.

A ONU determinou que fosse disponibilizada uma página na Internet para que os habitantes pudessem consultar em qual dos novos países suas residências estão,
e você foi contratado para ajudar a implementar o sistema.

Entrada
A entrada contém vários casos de teste.
A primeira linha de um caso de teste contém um inteiro K indicando o número de consultas que serão realizadas (0 < K ≤ 103).
A segunda linha de um caso de teste contém dois números inteiros N e M representando as coordenadas do ponto divisor (-104 < N, M < 104).
Cada uma das K linhas seguintes contém dois inteiros X e Y representando as coordenadas de uma residência (-104 ≤ X, Y ≤ 104).
Em todas as coordenadas dadas, o primeiro valor corresponde à direção leste-oeste, e o segundo valor corresponde à direção norte-sul.

O final da entrada é indicado por uma linha que contém apenas o número zero.

Saída
Para cada caso de teste da entrada seu programa deve imprimir uma linha contendo:

a palavra divisa se a residência encontra-se em cima de uma das linhas divisórias (norte-sul ou leste-oeste);
NO se a residência encontra-se na Nlogônia do Noroeste;
NE se a residência encontra-se na Nlogônia do Nordeste;
SE se a residência encontra-se na Nlogônia do Sudeste;
SO se a residência encontra-se na Nlogônia do Sudoeste.
Exemplo de Entrada	Exemplo de Saída
3
2 1
10 10
-10 1
0 33
4
-1000 -1000
-1000 -1000
0 0
-2000 -10000
-999 -1001
0

NE
divisa
NO
divisa
NE
SO
SE

*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int numeroEntradas = -1, N = 0, M = 0, XRes = 0, YRes = 0;
    
    //Entrada
    while(numeroEntradas != 0) {
        cin >> numeroEntradas;
        cin >> N >> M; //coord Pontos divisores
        //Desenvolvimento
        for(int i = 0; i < numeroEntradas; i++) {
            cin >> XRes >> YRes;
            
            //DIVISA
            if(XRes == N || YRes == M) { //ficou no inicio 0/0
                cout << "divisa" << endl;
            }
            
            //POSITIVOS 
            else if(XRes > N && YRes > M) { //caso positivo em X Y
                cout << "NE" << endl;
            } 
            
            else if(XRes > N && YRes < M) { //caso positivo em X e negativo em Y
                cout << "SE" << endl;
            }
            
            else if(XRes < N && YRes > M) { //Caso positivo em Y e negativo em X
                cout << "NO" << endl;
            }
            
            //NEGATIVOS
            else if(XRes < N && YRes < M) { //Caso negativo em X Y
                cout << "SO" << endl;
            }
        }
    }
    
    return 0;
}