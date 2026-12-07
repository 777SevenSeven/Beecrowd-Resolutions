/*
 * Beecrowd | 1387 - Og
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Implementação simples
 * Link: https://judge.beecrowd.com/pt/problems/view/1387
 */

#include <iostream>
using namespace std;

int main() {
    int L = -1, R = -1, total = 0;
    
    while(cin >> L >> R) {
        if(L == 0 && R == 0) {
            break;
        }
        
        total = L + R;
        
        cout << total << endl;
    }
    
    return 0;
}