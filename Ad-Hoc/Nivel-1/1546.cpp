/*
 * Beecrowd | 1546 - Feedback
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1546
 */

/******************************************************************************
Muitos alunos de diversas universidades conhecem o portal de programação IRU.
Este portal possui milhares de problemas de programação disponíveis. 
Diariamente a equipe do IRU recebe diversos feedbacks (elogios, bugs, dúvidas, sugestões, ...)
que precisam primeiramente ser atribuídos para membros da equipe resolver.

Como a equipe é muito ocupada e não tem tempo para classificar estes feedbacks, 
você foi convidado a escrever um programa que faça isso e mostre quem será o membro responsável por resolver e responder o feedback.

Os membros responsáveis em cada setor são:

Elogios: Rolien
Bugs: Naej
Dúvidas: Elehcim
Sugestões: Odranoel

Entrada
O primeiro valor a ser lido é o número de casos de teste N (1 < N < 100).
Cada caso de teste representa um dia de trabalho respondendo feedbacks. 
Cada caso de teste inicia com K (1 < K < 50), indicando o número de feedbacks recebidos naquela data. 
Seguem K linhas indicando a categoria de cada um dos feedbacks, conforme mostrado acima (1, 2, 3 ou 4).

Saída
Para cada caso de teste você deve imprimir o nome do membro da equipe responsável por responder o feedback.

Exemplo de Entrada	Exemplo de Saída
2
4
1
1
3
4
3
3
3
2

                        Rolien
                        Rolien
                        Elehcim
                        Odranoel
                        Elehcim
                        Elehcim
                        Naej
*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int casosTeste = 0, dia = 0, categoria = 0;
    
    //Entrada
    cin >> casosTeste;

    for(int i = 0; i < casosTeste; i++) {

        cin >> dia;

        for(int j = 0; j < dia; j++) {

            cin >> categoria;
            
            //Desenvolvimento e Saida
            if(categoria == 1) {
                cout << "Rolien" << endl;
            } 
            else if(categoria == 2) {
                cout << "Naej" << endl;
            } 
            else if(categoria == 3) {
                cout << "Elehcim" << endl;
            } 
            else if(categoria == 4) {
                cout << "Odranoel" << endl;
            }
        }
    }

    return 0;
}