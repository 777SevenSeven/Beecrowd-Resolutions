/*
 * Beecrowd | 1667 - HTML
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1667
 */

#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    //variaveis
    string entrada, token;
    string linha;
    ostringstream saida;

    //entrada
    while (getline(cin, entrada)) {
        stringstream ss(entrada);

        while (ss >> token) {

            //desenvolvimento
            if (token == "<br>") {
                saida << linha << '\n';
                linha.clear();
            }
            else if (token == "<hr>") {
                if (!linha.empty()) {
                    saida << linha << '\n';
                    linha.clear();
                }

                saida << string(80, '-') << '\n';
            }
            else {
                if (linha.empty()) {
                    linha = token;
                }
                else if (linha.size() + 1 + token.size() <= 80) {
                    linha += " " + token;
                }
                else {
                    saida << linha << '\n';
                    linha = token;
                }
            }
        }
    }

    if (!linha.empty())
        saida << linha << '\n';

    //saida
    cout << saida.str();

    return 0;
}