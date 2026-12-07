/*
 * Beecrowd | 1386 - Códigos Ambíguos
 * Categoria: Strings | Nível 10 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1386
 */

//variaveis

#include <iostream>
#include <vector>
#include <string>
#include <queue>
#include <unordered_map>
#include <limits>
#include <algorithm>

using namespace std;


//entrada

int resolver(const vector<string>& palavras) {

    //variaveis

    unordered_map<string, int> distancias;

    using Estado = pair<int, string>;

    priority_queue<
        Estado,
        vector<Estado>,
        greater<Estado>
    > fila;

    int n = palavras.size();

    const int INF = numeric_limits<int>::max();


//desenvolvimento

    // Inicialização das distâncias
    for (int i = 0; i < n; i++) {

        const string& a = palavras[i];

        for (int j = 0; j < n; j++) {

            if (i == j) {
                continue;
            }

            const string& b = palavras[j];

            if (
                b.size() >= a.size() &&
                b.compare(0, a.size(), a) == 0
            ) {

                string resto = b.substr(a.size());

                if (!resto.empty()) {

                    int distancia = a.size();

                    if (
                        distancia <
                        (distancias.count(resto)
                            ? distancias[resto]
                            : INF)
                    ) {

                        distancias[resto] = distancia;

                        fila.push({
                            distancia,
                            resto
                        });
                    }
                }
            }
        }
    }


    // Busca pelo menor custo
    int melhor = INF;

    while (!fila.empty()) {

        auto [distancia, resto] = fila.top();

        fila.pop();

        if (distancia != distancias[resto]) {
            continue;
        }

        if (distancia >= melhor) {
            break;
        }

        for (const string& palavra : palavras) {

            if (resto == palavra) {

                melhor = min(
                    melhor,
                    distancia + (int)resto.size()
                );
            }

            else if (
                palavra.size() >= resto.size() &&
                palavra.compare(0, resto.size(), resto) == 0
            ) {

                string novoResto =
                    palavra.substr(resto.size());

                int novaDistancia =
                    distancia + resto.size();

                if (
                    novaDistancia <
                    (distancias.count(novoResto)
                        ? distancias[novoResto]
                        : INF)
                ) {

                    distancias[novoResto] = novaDistancia;

                    fila.push({
                        novaDistancia,
                        novoResto
                    });
                }
            }

            else if (
                resto.size() >= palavra.size() &&
                resto.compare(0, palavra.size(), palavra) == 0
            ) {

                string novoResto =
                    resto.substr(palavra.size());

                int novaDistancia =
                    distancia + palavra.size();

                if (
                    novaDistancia <
                    (distancias.count(novoResto)
                        ? distancias[novoResto]
                        : INF)
                ) {

                    distancias[novoResto] = novaDistancia;

                    fila.push({
                        novaDistancia,
                        novoResto
                    });
                }
            }
        }
    }


//saida

    return melhor == INF ? -1 : melhor;
}


int main() {

    //variaveis

    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;

    vector<string> resultados;


//entrada

    while (cin >> n && n != 0) {

        vector<string> palavras(n);

        for (int i = 0; i < n; i++) {
            cin >> palavras[i];
        }


//desenvolvimento

        int resultado = resolver(palavras);

        resultados.push_back(to_string(resultado));
    }


//saida

    for (int i = 0; i < (int)resultados.size(); i++) {

        cout << resultados[i] << '\n';
    }

    return 0;
}