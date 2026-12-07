/*
 * Beecrowd | 1898 - Soma de Propina
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1898
 */

#include <iostream>
#include <string>
#include <sstream>
#include <iomanip>
using namespace std;

//desenvolvimento
string limpar(const string& texto) {
    string resultado;

    for (char c : texto) {
        if ((c >= '0' && c <= '9') || c == '.')
            resultado += c;
    }

    return resultado;
}

long long paraCentavos(const string& valor) {
    string inteiro;
    string decimal;

    size_t ponto = valor.find('.');

    if (ponto != string::npos) {
        inteiro = valor.substr(0, ponto);
        decimal = valor.substr(ponto + 1);

        decimal += "00";
        decimal = decimal.substr(0, 2);
    } else {
        inteiro = valor;
        decimal = "00";
    }

    if (inteiro.empty())
        inteiro = "0";

    long long reais = stoll(inteiro);
    long long centavos = stoll(decimal);

    return reais * 100 + centavos;
}

int main() {
    //entrada
    string primeiro, segundo;

    getline(cin, primeiro);
    getline(cin, segundo);

    //variaveis
    string valor1 = limpar(primeiro);
    string valor2 = limpar(segundo);

    string cpf;
    string restante;

    int digitosCpf = 0;

    //desenvolvimento
    for (char c : valor1) {
        if (c >= '0' && c <= '9') {
            if (digitosCpf < 11) {
                cpf += c;
                digitosCpf++;
            } else {
                restante += c;
            }
        } else {
            restante += c;
        }
    }

    valor1 = restante;

    long long total = paraCentavos(valor1) + paraCentavos(valor2);

    long long reais = total / 100;
    long long centavos = total % 100;

    //saida
    cout << "cpf " << cpf << '\n';
    cout << reais << '.' << setfill('0') << setw(2) << centavos << '\n';

    return 0;
}