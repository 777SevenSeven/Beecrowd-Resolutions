/*
 * Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
 * Categoria: Strings | Nível 10
 * Link: https://judge.beecrowd.com/pt/problems/view/1503
 */

#include <bits/stdc++.h>
using namespace std;

const long long MOD1 = 1000000007LL;
const long long MOD2 = 1000000009LL;
const long long BASE = 911382323LL;

//variaveis

//desenvolvimento
void manacher(const string& s, vector<int>& d1, vector<int>& d2) {
    int n = (int)s.size();

    d1.assign(n, 0);
    d2.assign(n, 0);

    int l = 0, r = -1;

    for (int i = 0; i < n; i++) {
        int k = (i > r) ? 1 : min(d1[l + r - i], r - i + 1);

        while (i - k >= 0 && i + k < n && s[i - k] == s[i + k]) {
            k++;
        }

        d1[i] = k;

        if (i + k - 1 > r) {
            l = i - k + 1;
            r = i + k - 1;
        }
    }

    l = 0;
    r = -1;

    for (int i = 0; i < n; i++) {
        int k = (i > r) ? 0 : min(d2[l + r - i + 1], r - i + 1);

        while (i - k - 1 >= 0 && i + k < n &&
               s[i - k - 1] == s[i + k]) {
            k++;
        }

        d2[i] = k;

        if (i + k - 1 > r) {
            l = i - k;
            r = i + k - 1;
        }
    }
}

long long chave(long long h1, long long h2) {
    return h1 * MOD2 + h2;
}

long long hashSubstring(
    const vector<long long>& prefixo,
    const vector<long long>& potencias,
    int inicio,
    int tamanho,
    long long modulo
) {
    return (prefixo[inicio + tamanho] -
            prefixo[inicio] * potencias[tamanho] % modulo +
            modulo) % modulo;
}

bool existe(
    int L,
    bool par,
    const string& base,
    const vector<int>& d1,
    const vector<int>& d2,
    const vector<string>& strings,
    const vector<vector<long long>>& pref1,
    const vector<vector<long long>>& pref2,
    const vector<long long>& pot1,
    const vector<long long>& pot2
) {
    int n = (int)base.size();

    unordered_set<long long> candidatos;

    //entrada
    if (par) {
        for (int i = 0; i < n; i++) {
            if (d2[i] >= L / 2) {
                int inicio = i - L / 2;

                long long h1 = hashSubstring(pref1[0], pot1, inicio, L, MOD1);
                long long h2 = hashSubstring(pref2[0], pot2, inicio, L, MOD2);

                candidatos.insert(chave(h1, h2));
            }
        }
    } else {
        for (int i = 0; i < n; i++) {
            if (d1[i] >= (L + 1) / 2) {
                int inicio = i - L / 2;

                long long h1 = hashSubstring(pref1[0], pot1, inicio, L, MOD1);
                long long h2 = hashSubstring(pref2[0], pot2, inicio, L, MOD2);

                candidatos.insert(chave(h1, h2));
            }
        }
    }

    if (candidatos.empty()) {
        return false;
    }

    //desenvolvimento
    for (int k = 1; k < (int)strings.size(); k++) {
        const string& s = strings[k];
        int m = (int)s.size();

        unordered_set<long long> encontrados;

        long long h1 = 0;
        long long h2 = 0;

        for (int i = 0; i < L; i++) {
            int valor = s[i] - 'a' + 1;

            h1 = (h1 * BASE + valor) % MOD1;
            h2 = (h2 * BASE + valor) % MOD2;
        }

        if (candidatos.count(chave(h1, h2))) {
            encontrados.insert(chave(h1, h2));
        }

        for (int i = L; i < m; i++) {
            int valorSaida = s[i - L] - 'a' + 1;
            int valorEntrada = s[i] - 'a' + 1;

            h1 = (h1 - valorSaida * pot1[L - 1] % MOD1 + MOD1) % MOD1;
            h1 = (h1 * BASE + valorEntrada) % MOD1;

            h2 = (h2 - valorSaida * pot2[L - 1] % MOD2 + MOD2) % MOD2;
            h2 = (h2 * BASE + valorEntrada) % MOD2;

            long long atual = chave(h1, h2);

            if (candidatos.count(atual)) {
                encontrados.insert(atual);
            }
        }

        candidatos.swap(encontrados);

        if (candidatos.empty()) {
            return false;
        }
    }

    //saida
    return !candidatos.empty();
}

int resolver(vector<string> strings) {
    sort(strings.begin(), strings.end(),
         [](const string& a, const string& b) {
             return a.size() < b.size();
         });

    const string& base = strings[0];

    int n = (int)base.size();

    vector<int> d1, d2;
    manacher(base, d1, d2);

    vector<long long> pot1(n + 1, 1);
    vector<long long> pot2(n + 1, 1);

    for (int i = 1; i <= n; i++) {
        pot1[i] = pot1[i - 1] * BASE % MOD1;
        pot2[i] = pot2[i - 1] * BASE % MOD2;
    }

    vector<vector<long long>> pref1(strings.size());
    vector<vector<long long>> pref2(strings.size());

    for (int k = 0; k < (int)strings.size(); k++) {
        int m = (int)strings[k].size();

        pref1[k].assign(m + 1, 0);
        pref2[k].assign(m + 1, 0);

        for (int i = 0; i < m; i++) {
            int valor = strings[k][i] - 'a' + 1;

            pref1[k][i + 1] = (pref1[k][i] * BASE + valor) % MOD1;
            pref2[k][i + 1] = (pref2[k][i] * BASE + valor) % MOD2;
        }
    }

    // Busca binária para comprimentos ímpares
    int esq = 1;
    int dir = (n + 1) / 2;
    int melhorImpar = 0;

    while (esq <= dir) {
        int meio = (esq + dir) / 2;
        int L = 2 * meio - 1;

        if (existe(L, false, base, d1, d2, strings,
                   pref1, pref2, pot1, pot2)) {
            melhorImpar = L;
            esq = meio + 1;
        } else {
            dir = meio - 1;
        }
    }

    // Busca binária para comprimentos pares
    esq = 1;
    dir = n / 2;
    int melhorPar = 0;

    while (esq <= dir) {
        int meio = (esq + dir) / 2;
        int L = 2 * meio;

        if (existe(L, true, base, d1, d2, strings,
                   pref1, pref2, pot1, pot2)) {
            melhorPar = L;
            esq = meio + 1;
        } else {
            dir = meio - 1;
        }
    }

    return max(melhorImpar, melhorPar);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    //entrada
    int n;

    //desenvolvimento
    while (cin >> n) {
        vector<string> strings(n);

        for (int i = 0; i < n; i++) {
            cin >> strings[i];
        }

        //saida
        cout << resolver(strings) << '\n';
    }

    return 0;
}