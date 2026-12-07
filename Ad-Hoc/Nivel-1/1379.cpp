/*
 * Beecrowd | 1379 - Problema com Mediana e Média
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1379
 */

/******************************************************************************
A média de três inteiros A, B e C é (A + B + C)/3.
A mediana de três números inteiros seria então aquela que estaria no meio, se forem ordenados em ordem não decrescente.
Dados dois números inteiros A e B, retornar o mínimo inteiro possível C, tal que a média e a mediana de A, B e C, sejam iguais.

Entrada
Cada caso de teste é dado em uma única linha que contém dois inteiros A e B (1 ≤ A ≤ B ≤ 109).
O último caso de teste é seguido por uma linha contendo dois zeros.

Saída
Para cada caso de teste, imprima uma linha que contenha o mínimo inteiro possível C, de forma que a média e a mediana de A, B e C sejam iguais.

Exemplo de Entrada
1 2
6 10
1 1000000000
0 0

Exemplo de Saída
0
2
-999999998
*******************************************************************************/
#include <iostream>
using namespace std;

int main() {
    long long A = 0, B = 0;

    while(cin >> A >> B && (A != 0 || B != 0)) {

        long long C = (2 * A) - B;

        cout << C << endl;
    }

    return 0;
}