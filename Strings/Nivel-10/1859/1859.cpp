/*
 * Beecrowd | 1859 - Arqueologia Congelante
 * Categoria: Strings | Nível 10 | Assunto: Sufixos, corte mínimo
 * Link: https://judge.beecrowd.com/pt/problems/view/1859
 */

#include <bits/stdc++.h>
using namespace std;

//variaveis
const long long MOD1 = 1000000007LL;
const long long MOD2 = 1000000009LL;
const long long BASE = 911382323LL;

using ull = unsigned long long;

//desenvolvimento
long long potencia(long long base, int expoente, long long modulo) {
    long long resultado = 1;

    while (expoente > 0) {
        if (expoente & 1)
            resultado = (__int128)resultado * base % modulo;

        base = (__int128)base * base % modulo;
        expoente >>= 1;
    }

    return resultado;
}

long long normalizar(__int128 valor, long long modulo) {
    valor %= modulo;

    if (valor < 0)
        valor += modulo;

    return (long long)valor;
}

unordered_set<ull> hashesCirculares(const string& s, int k) {
    int n = (int)s.size();

    unordered_set<ull> resultado;

    if (k == 0) {
        resultado.insert(0);
        return resultado;
    }

    string texto = s + s.substr(0, k - 1);

    long long h1 = 0;
    long long h2 = 0;

    for (int i = 0; i < k; i++) {
        int c = (unsigned char)texto[i];

        h1 = (( __int128)h1 * BASE + c) % MOD1;
        h2 = (( __int128)h2 * BASE + c) % MOD2;
    }

    long long pot1 = potencia(BASE, k - 1, MOD1);
    long long pot2 = potencia(BASE, k - 1, MOD2);

    resultado.insert(((ull)h1 << 32) | (ull)h2);

    for (int i = 1; i < n; i++) {
        int antigo = (unsigned char)texto[i - 1];
        int novo = (unsigned char)texto[i + k - 1];

        h1 = normalizar(
            ((__int128)h1 - (__int128)antigo * pot1) * BASE + novo,
            MOD1
        );

        h2 = normalizar(
            ((__int128)h2 - (__int128)antigo * pot2) * BASE + novo,
            MOD2
        );

        resultado.insert(((ull)h1 << 32) | (ull)h2);
    }

    return resultado;
}

int corteMinimo(vector<vector<long long>>& grafo) {
    int n = (int)grafo.size();

    if (n <= 1)
        return 0;

    vector<int> vertices(n);

    iota(vertices.begin(), vertices.end(), 0);

    long long melhor = LLONG_MAX;

    while (vertices.size() > 1) {
        vector<bool> usados(n, false);
        vector<long long> pesos(n, 0);

        int anterior = -1;

        for (int passo = 0; passo < (int)vertices.size(); passo++) {
            int escolhido = -1;

            for (int v : vertices) {
                if (!usados[v] &&
                    (escolhido == -1 || pesos[v] > pesos[escolhido])) {
                    escolhido = v;
                }
            }

            if (passo == (int)vertices.size() - 1) {
                melhor = min(melhor, pesos[escolhido]);

                if (melhor == 0)
                    return 0;

                for (int v : vertices) {
                    if (v != escolhido && v != anterior) {
                        grafo[anterior][v] += grafo[escolhido][v];
                        grafo[v][anterior] = grafo[anterior][v];
                    }
                }

                vertices.erase(
                    find(vertices.begin(), vertices.end(), escolhido)
                );

                break;
            }

            usados[escolhido] = true;
            anterior = escolhido;

            for (int v : vertices) {
                if (!usados[v])
                    pesos[v] += grafo[escolhido][v];
            }
        }
    }

    return (int)melhor;
}

int resolver(const vector<string>& strings, int P) {
    int n = (int)strings.size();

    vector<int> tamanhos(n);

    for (int i = 0; i < n; i++)
        tamanhos[i] = (int)strings[i].size();

    if (P == 0)
        return n - 1;

    vector<vector<long long>> grafo(
        n, vector<long long>(n, 0)
    );

    // Comprimento mínimo necessário para cada par
    vector<vector<int>> comprimento(
        n, vector<int>(n, 0)
    );

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            long long minimo = min(tamanhos[i], tamanhos[j]);

            comprimento[i][j] =
                (int)((minimo * P + 99) / 100);
        }
    }

    // Agrupar pares pelo comprimento necessário
    map<int, vector<pair<int, int>>> grupos;

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int k = comprimento[i][j];

            grupos[k].push_back({i, j});
        }
    }

    // Encontrar pares parentes por hashing circular
    for (const auto& grupo : grupos) {
        int k = grupo.first;

        const vector<pair<int, int>>& pares = grupo.second;

        if (k == 0) {
            for (const auto& par : pares) {
                int i = par.first;
                int j = par.second;

                grafo[i][j] = 1;
                grafo[j][i] = 1;
            }

            continue;
        }

        unordered_map<ull, vector<int>> proprietarios;

        for (int i = 0; i < n; i++) {
            if (tamanhos[i] < k)
                continue;

            unordered_set<ull> hashes =
                hashesCirculares(strings[i], k);

            for (ull h : hashes)
                proprietarios[h].push_back(i);
        }

        // Identificar os pares relevantes
        unordered_set<ull> paresRelevantes;

        for (const auto& par : pares) {
            ull chave = ((ull)par.first << 32) | (ull)par.second;

            paresRelevantes.insert(chave);
        }

        // Construir as conexões do grafo
        for (const auto& entrada : proprietarios) {
            const vector<int>& indices = entrada.second;

            if (indices.size() < 2)
                continue;

            for (int a = 0; a < (int)indices.size(); a++) {
                int i = indices[a];

                for (int b = a + 1; b < (int)indices.size(); b++) {
                    int j = indices[b];

                    ull chave = ((ull)i << 32) | (ull)j;

                    if (paresRelevantes.count(chave)) {
                        grafo[i][j] = 1;
                        grafo[j][i] = 1;
                    }
                }
            }
        }
    }

    return corteMinimo(grafo);
}

//entrada
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, P;

    vector<int> saida;

    while (cin >> n >> P) {
        vector<string> strings(n);

        for (int i = 0; i < n; i++)
            cin >> strings[i];

        saida.push_back(resolver(strings, P));
    }

    //saida
    for (int i = 0; i < (int)saida.size(); i++)
        cout << saida[i] << '\n';

    return 0;
}