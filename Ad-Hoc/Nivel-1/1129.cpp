/*
 * Beecrowd | 1129 - Leitura Ótica
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Ad hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1129
 */

/******************************************************************************
Durante o processamento, a prova é escaneada usando tons de cinza entre 0 (preto total) e 255 (branco total).
Após detectar os cinco retângulos correspondentes a cada uma das alternativas, ele calcula a média dos tons de cinza de cada pixel,
retornando um valor inteiro correspondente àquela alternativa. Se o quadrado foi preenchido corretamente o valor da média é zero (preto total).
Se o quadrado foi deixado em branco o valor da média é 255 (branco total).
Assim, idealmente, se os valores de cada quadrado de uma questão são (255, 0, 255, 255, 255), sabemos que o aluno marcou a alternativa B para essa questão.
No entanto, como as folhas são processadas individualmente,
o valor médio de nível de cinza para o quadrado totalmente preenchido não é necessariamente 0 (pode ser maior);
da mesma forma, o valor para o quadrado não preenchido não é necessariamente 255 (pode ser menor).
O prof. João determinou que os quadrados seriam divididos em duas classes: 
aqueles com média menor ou igual a 127 serão considerados pretos e aqueles com média maior a 127 serão considerados brancos.

Obviamente, nem todas as questões das folhas de resposta são marcadas de maneira correta.
Pode acontecer de um aluno se enganar e marcar mais de uma alternativa na mesma questão, ou não marcar nenhuma alternativa.
Nesses casos, a resposta deve ser desconsiderada.

O professor João necessita agora de um voluntário para escrever um programa que,
dados os valores dos cinco retângulos correspondentes às alternativas de uma questão determine qual a alternativa corretamente marcada, 
ou se a resposta à questão deve ser desconsiderada.

Entrada
A entrada contém vários casos de teste.
A primeira linha de um caso de teste contém um número inteiro N indicando o número de questões da folha de respostas (1 ≤ N ≤ 255).
Cada uma das N linhas seguintes descreve a resposta a uma questão e contém cinco números inteiros A, B, C, D e E,
indicando os valores de nível de cinza médio para cada uma das alternativas da resposta (0 ≤ A, B, C, D, E ≤ 255).

O ultimo caso de teste é seguido por uma linha que contém apenas um número zero.

Saída
Para cada caso de teste da entrada seu programa deve imprimir N linhas, cada linha correspondendo a uma questão.
Se a resposta à questão foi corretamente preenchida na folha de resposta, a linha deve conter a alternativa marcada (‘A’, ‘B’, ‘C’, ‘D’ ou ‘E’).
Caso contrário, a linha deve conter o caractere ‘*’ (asterisco).

Exemplo de Entrada
3
0 255 255 255 255
255 255 255 255 0
255 255 127 255 255
4
200 200 200 0 200
200 1 200 200 1
1 2 3 4 5
255 5 200 130 205
0

Exemplo de Saída
A
E
C
D
*
*
B

Maratona de Programação da SBC 2010

*******************************************************************************/
#include <iostream>
using namespace std;


char testadorAlternativas(int A, int B, int C, int D, int E) {

    int alternativas[5] = {A, B, C, D, E};

    int marcadas = 0;
    char resposta = '*';

    for(int i = 0; i < 5; i++) {

        if(alternativas[i] <= 127) {
            marcadas++;
            resposta = 'A' + i;
        }

    }

    if(marcadas == 1) {
        return resposta;
    }

    return '*';
}

int main()
{
    //Variáveis
    int casosTeste = -1, A = 0, B = 0, C = 0, D = 0, E = 0;
    
    //Entrada
    while(casosTeste != 0) {
        cin >> casosTeste;
        for(int i = 0; i < casosTeste; i++) {
            cin >> A >> B >> C >> D >> E;
        
            //Saída
            cout << testadorAlternativas(A, B, C, D, E) << endl;
        }
    }
    return 0;
}