/*
 * Beecrowd | 1853 - O Jogo da Confiança de Daenerys
 * Categoria: Strings | Nível 10 | Assunto: Aho-Corasick, Grundy Number…
 * Link: https://judge.beecrowd.com/pt/problems/view/1853
 */

#include <bits/stdc++.h>
using namespace std;

//variaveis
string resolver(
    const vector<string>& adjetivos,
    const vector<string>& strings,
    const vector<int>& limites,
    int L
) {
    // Trie
    vector<vector<int>> filhos(1, vector<int>(L, -1));
    vector<int> falha(1, 0);
    vector<bool> proibido(1, false);

    for (const string& palavra : adjetivos) {
        int estado = 0;

        for (char c : palavra) {
            int letra = c - 'a';

            if (filhos[estado][letra] == -1) {
                filhos[estado][letra] = filhos.size();

                filhos.push_back(vector<int>(L, -1));
                falha.push_back(0);
                proibido.push_back(false);
            }

            estado = filhos[estado][letra];
        }

        proibido[estado] = true;
    }

    // Aho-Corasick
    queue<int> fila;

    for (int letra = 0; letra < L; letra++) {
        int proximo = filhos[0][letra];

        if (proximo == -1) {
            filhos[0][letra] = 0;
        } else {
            fila.push(proximo);
        }
    }

    while (!fila.empty()) {
        int estado = fila.front();
        fila.pop();

        if (proibido[falha[estado]]) {
            proibido[estado] = true;
        }

        for (int letra = 0; letra < L; letra++) {
            int proximo = filhos[estado][letra];

            if (proximo == -1) {
                filhos[estado][letra] =
                    filhos[falha[estado]][letra];
            } else {
                falha[proximo] =
                    filhos[falha[estado]][letra];

                fila.push(proximo);
            }
        }
    }

    int quantidade = filhos.size();

    // Grundy por estado do automato e quantidade de letras adicionadas
    int maxF = *max_element(limites.begin(), limites.end());

    vector<vector<int>> grundy(
        quantidade,
        vector<int>(maxF + 1, 0)
    );

    for (int restantes = 1; restantes <= maxF; restantes++) {
        for (int estado = 0; estado < quantidade; estado++) {
            if (proibido[estado]) {
                continue;
            }

            vector<bool> vistos(L + 1, false);

            for (int letra = 0; letra < L; letra++) {
                int proximo = filhos[estado][letra];

                int valor;

                if (proibido[proximo]) {
                    valor = 0;
                } else {
                    valor = grundy[proximo][restantes - 1];
                }

                if (valor <= L) {
                    vistos[valor] = true;
                }
            }

            int g = 0;

            while (g <= L && vistos[g]) {
                g++;
            }

            grundy[estado][restantes] = g;
        }
    }

    // XOR dos Grundy de cada string
    int xorTotal = 0;

    for (int i = 0; i < (int)strings.size(); i++) {
        int estado = 0;

        for (char c : strings[i]) {
            estado = filhos[estado][c - 'a'];
        }

        xorTotal ^= grundy[estado][limites[i]];
    }

    return xorTotal ? "Tyrion" : "Daenerys";
}

//entrada
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int D, L;

    //desenvolvimento
    while (cin >> D >> L) {
        vector<string> adjetivos(D);

        for (int i = 0; i < D; i++) {
            cin >> adjetivos[i];
        }

        int S;
        cin >> S;

        vector<string> strings(S);
        vector<int> limites(S);

        for (int i = 0; i < S; i++) {
            cin >> strings[i] >> limites[i];
        }

        //saida
        cout << resolver(adjetivos, strings, limites, L) << '\n';
    }

    return 0;
}