/*
 * Beecrowd | 1530 - Quantas Substrings?
 * Categoria: Strings | Nível 9 | Assunto: Autômato de sufixos
 * Link: https://judge.beecrowd.com/pt/problems/view/1530
 */

#include <iostream>
#include <vector>
#include <unordered_map>
#include <string>
using namespace std;

struct Estado {
    unordered_map<unsigned char, int> transicoes;
    int tamanho;
    int link;

    Estado() {
        tamanho = 0;
        link = -1;
    }
};

//variaveis
vector<string> resolver(const string& instrucoes) {
    vector<Estado> estados(1);

    int ultimo = 0;
    long long total = 0;

    vector<string> saida;

    //desenvolvimento
    for (unsigned char caractere : instrucoes) {
        if (caractere == 63) {
            saida.push_back(to_string(total));
            continue;
        }

        int atual = estados.size();

        Estado novo;
        novo.tamanho = estados[ultimo].tamanho + 1;
        novo.link = 0;

        estados.push_back(novo);

        int p = ultimo;

        while (p != -1 &&
               estados[p].transicoes.find(caractere) == estados[p].transicoes.end()) {

            estados[p].transicoes[caractere] = atual;
            p = estados[p].link;
        }

        if (p == -1) {
            estados[atual].link = 0;
        } else {
            int q = estados[p].transicoes[caractere];

            if (estados[p].tamanho + 1 == estados[q].tamanho) {
                estados[atual].link = q;
            } else {
                int clone = estados.size();

                Estado copia = estados[q];
                copia.tamanho = estados[p].tamanho + 1;

                estados.push_back(copia);

                while (p != -1) {
                    auto it = estados[p].transicoes.find(caractere);

                    if (it == estados[p].transicoes.end() || it->second != q)
                        break;

                    it->second = clone;
                    p = estados[p].link;
                }

                estados[q].link = clone;
                estados[atual].link = clone;
            }
        }

        total += estados[atual].tamanho
               - estados[estados[atual].link].tamanho;

        ultimo = atual;
    }

    return saida;
}

int main() {
    //entrada
    string linha;
    vector<string> resultado;

    while (getline(cin, linha)) {
        vector<string> respostas = resolver(linha);

        for (const string& resposta : respostas) {
            resultado.push_back(resposta);
        }
    }

    //saida
    for (const string& resposta : resultado) {
        cout << resposta << '\n';
    }

    return 0;
}