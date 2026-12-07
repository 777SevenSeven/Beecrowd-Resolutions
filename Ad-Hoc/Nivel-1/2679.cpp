/*
 * Beecrowd | 2679 - Sucessor Par
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/2679
 */

#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int numero = 0, proximoPar = 0;
    
    //Entrada
    cin >> numero;
    
    //Desenvolvimento
    if((numero % 2) == 0) {
        proximoPar = numero + 2;
    } else {
        proximoPar = numero + 1;
    }
    
    //Saida
    cout << proximoPar << endl;

    return 0;
}