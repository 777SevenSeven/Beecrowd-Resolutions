/*
 * Beecrowd | 2868 - Errrou!
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2868
 */

/******************************************************************************
Tausfão apresenta um programa de televisão o qual dá prêmios aos participantes que respondem corretamente a cálculos matemáticos.
Quando os participantes erram, ele ressalta o quão longe a resposta está da esperada.
Levando em consideração somente as respostas erradas, ajude o Tausfão informando como deve ser a pronúncia do erro do participante.

Entrada
A entrada é composta por vários casos de teste. A primeira linha contém um número inteiro C, representando a quantidade de casos de teste. 
As próximas C linhas serão formadas por um número inteiro, seguido por um espaço, um caractere de operação (adição, subtração ou multiplicação),
outro número inteiro, mais um espaço, um sinal de igualdade, outro espaço e, por fim, um número inteiro,
representando o resultado dito pelo participante em relação ao referido cálculo do caso de teste.

Saída
Para cada caso de teste de entrada do seu programa, imprima a expressão “Errou!”, baseada na distância da resposta do participante em relação à resposta correta.

Exemplo de Entrada	Exemplo de Saída
3
7 + 6 = 10
7 x 6 = 50
7 - 6 = 5
                    Errrou!
                    Errrrrrrrou!
                    Errrrou!
*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int casosTeste = 0, resultado = 0, A = 0, B = 0, diferenca = 0;
    char simbolo, igual;
    
    //Entrada
    cin >> casosTeste;
    
    for(int i = 0; i < casosTeste; i++) {
        //Desenvolvimento
        cin >> A >> simbolo >> B >> igual >> resultado;
        if(simbolo == 'x') {
            if((A * B) != resultado) {
                diferenca = abs((A * B) - resultado);
                //Saida
                cout << 'E';
                
                for(int j = 0; j < diferenca; j++) {
                    cout << 'r';
                }
                
                cout << "ou!" << endl;
            }
        }
        else if(simbolo == '+') {
            if((A + B) != resultado) {
                diferenca = abs((A + B) - resultado);
                //Saida
                cout << 'E';
                
                for(int j = 0; j < diferenca; j++) {
                    cout << 'r';
                }
                
                cout << "ou!" << endl;
            }
        }
        else {
            if((A - B) != resultado) {
                diferenca = abs((A - B) - resultado);
                //Saida
                cout << 'E';
                
                for(int j = 0; j < diferenca; j++) {
                    cout << 'r';
                }
                
                cout << "ou!" << endl;
            }
        }
    }

    return 0;
}