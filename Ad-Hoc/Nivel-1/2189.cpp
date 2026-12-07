/*
 * Beecrowd | 2189 - Quermesse
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2189
 */

/******************************************************************************
Os alunos do último ano resolveram organizar uma quermesse para arrecadar fundos para a festa de formatura.
A festa prometia ser um sucesso, pois o pai de um dos formandos, Teófilo, dono de uma loja de informática,
decidiu doar um computador para ser sorteado entre os que comparecessem.
Os alunos prepararam barracas de quentão, pipoca, doces, ensaiaram a quadrilha e colocaram à venda ingressos numerados sequencialmente a partir de 1.
O número do ingresso serviria para o sorteio do computador.
Ficou acertado que Teófilo decidiria o método de sorteio; em princípio o sorteio seria, claro, computadorizado.

O local escolhido para a festa foi o ginásio da escola.
A entrada dos participantes foi pela porta principal, que possui uma roleta, onde passa uma pessoa por vez.
Na entrada, um funcionário inseriu, em uma lista no computador da escola, o número do ingresso, na ordem de chegada dos participantes. 
Depois da entrada de todos os participantes, Teófilo começou a trabalhar no computador para preparar o sorteio.
Verificando a lista de presentes, notou uma característica notável:
havia apenas um caso, em toda a lista, em que o participante que possuia o ingresso numerado com i, havia sido a i-ésima pessoa a entrar no ginásio. 
Teófilo ficou tão encantado com a coincidência que decidiu que o sorteio não seria necessário: esta pessoa seria o ganhador do computador.

Conhecendo a lista de participantes, por ordem de chegada, sua tarefa é determinar o número do ingresso premiado,
sabendo que o ganhador é o único participante que tem o número do ingresso igual à sua posição de entrada na festa. 

Entrada
A entrada é composta de vários conjuntos de teste.
A primeira linha de um conjunto de teste contém um número inteiro positivo N (0 ≤ N ≤ 10000) que indica o número de participantes da festa.
A linha seguinte contém a sequência, em ordem de entrada, dos N ingressos das pessoas que participaram da festa.
O final da entrada é indicado quando N = 0. Para cada conjunto de teste da entrada haverá um único ganhador.

Saída
Para cada conjunto de teste da entrada seu programa deve produzir três linhas.
A primeira linha identifica o conjunto de teste, no formato "Teste n", onde n é numerado a partir de 1.
A segunda linha deve conter o número do ingresso do ganhador, conforme determinado pelo seu programa. A terceira linha deve ser deixada em branco.
A grafia mostrada no Exemplo de Saída, abaixo, deve ser seguida rigorosamente.

Exemplo de Entrada	Exemplo de Saída
4

4 5 3 1

10

9 8 7 6 1 4 3 2 12 10

0

                        Teste 1

                        3


                        Teste 2

                        10
*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int numeroParticipantes = -1, numeroDoParticipante = 0, numeroTeste = 1, ganhador = 0;
    
    //Entrada
    while(cin >> numeroParticipantes && numeroParticipantes != 0) {
        
        ganhador = 0;
        
        //Desenvolvimento
        for(int i = 0; i < numeroParticipantes; i++) {

            cin >> numeroDoParticipante;

            if(numeroDoParticipante == i+1) {
                ganhador = numeroDoParticipante;
            }
        }
        
        //Saida
        cout << "Teste " << numeroTeste << endl;
        cout << ganhador << endl;
        cout << endl;

        numeroTeste++;
    }

    return 0;
}