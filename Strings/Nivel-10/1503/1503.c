/*
 * Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
 * Categoria: Strings | Nível 10
 * Link: https://judge.beecrowd.com/pt/problems/view/1503
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

#define MOD1 1000000007LL
#define MOD2 1000000009LL
#define BASE 911382323LL

typedef long long ll;
typedef uint64_t ull;

typedef struct {
    ll *pref1;
    ll *pref2;
} HashString;

//variaveis

//desenvolvimento

void manacher(const char *s, int n, int *d1, int *d2) {
    int l = 0, r = -1;

    for (int i = 0; i < n; i++) {
        int k = (i > r) ? 1 :
            (d1[l + r - i] < r - i + 1 ?
             d1[l + r - i] : r - i + 1);

        while (i - k >= 0 && i + k < n &&
               s[i - k] == s[i + k]) {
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
        int k = (i > r) ? 0 :
            (d2[l + r - i + 1] < r - i + 1 ?
             d2[l + r - i + 1] : r - i + 1);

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

ll hash_substring(
    ll *prefixo,
    ll *potencias,
    int inicio,
    int tamanho,
    ll modulo
) {
    return (prefixo[inicio + tamanho] -
            prefixo[inicio] * potencias[tamanho] % modulo +
            modulo) % modulo;
}

ull chave(ll h1, ll h2) {
    return (ull)h1 * (ull)MOD2 + (ull)h2;
}

int existe(
    int L,
    int par,
    int n,
    int *d1,
    int *d2,
    char **strings,
    int quantidade,
    HashString *hashes,
    ll *pot1,
    ll *pot2
) {
    ull *candidatos = malloc((n + 1) * sizeof(ull));
    ull *encontrados = malloc((n + 1) * sizeof(ull));

    if (candidatos == NULL || encontrados == NULL) {
        free(candidatos);
        free(encontrados);
        return 0;
    }

    int qtd = 0;

    //entrada
    if (par) {
        for (int i = 0; i < n; i++) {
            if (d2[i] >= L / 2) {
                int inicio = i - L / 2;

                ll h1 = hash_substring(
                    hashes[0].pref1, pot1, inicio, L, MOD1
                );

                ll h2 = hash_substring(
                    hashes[0].pref2, pot2, inicio, L, MOD2
                );

                candidatos[qtd++] = chave(h1, h2);
            }
        }
    } else {
        for (int i = 0; i < n; i++) {
            if (d1[i] >= (L + 1) / 2) {
                int inicio = i - L / 2;

                ll h1 = hash_substring(
                    hashes[0].pref1, pot1, inicio, L, MOD1
                );

                ll h2 = hash_substring(
                    hashes[0].pref2, pot2, inicio, L, MOD2
                );

                candidatos[qtd++] = chave(h1, h2);
            }
        }
    }

    if (qtd == 0) {
        free(candidatos);
        free(encontrados);
        return 0;
    }

    //desenvolvimento
    for (int k = 1; k < quantidade; k++) {
        const char *s = strings[k];
        int m = (int)strlen(s);

        if (m < L) {
            qtd = 0;
            break;
        }

        int qtdEncontrados = 0;

        ll h1 = 0;
        ll h2 = 0;

        for (int i = 0; i < L; i++) {
            int valor = s[i] - 'a' + 1;

            h1 = (h1 * BASE + valor) % MOD1;
            h2 = (h2 * BASE + valor) % MOD2;
        }

        for (int i = 0; i <= m - L; i++) {
            if (i > 0) {
                int valorSaida = s[i - 1] - 'a' + 1;
                int valorEntrada = s[i + L - 1] - 'a' + 1;

                h1 = (h1 -
                      valorSaida * pot1[L - 1] % MOD1 +
                      MOD1) % MOD1;

                h1 = (h1 * BASE + valorEntrada) % MOD1;

                h2 = (h2 -
                      valorSaida * pot2[L - 1] % MOD2 +
                      MOD2) % MOD2;

                h2 = (h2 * BASE + valorEntrada) % MOD2;
            }

            ull atual = chave(h1, h2);

            for (int j = 0; j < qtd; j++) {
                if (candidatos[j] == atual) {
                    int repetido = 0;

                    for (int x = 0; x < qtdEncontrados; x++) {
                        if (encontrados[x] == atual) {
                            repetido = 1;
                            break;
                        }
                    }

                    if (!repetido) {
                        encontrados[qtdEncontrados++] = atual;
                    }

                    break;
                }
            }
        }

        ull *temp = candidatos;
        candidatos = encontrados;
        encontrados = temp;

        qtd = qtdEncontrados;

        if (qtd == 0) {
            break;
        }
    }

    //saida
    int resultado = qtd > 0;

    free(candidatos);
    free(encontrados);

    return resultado;
}

int comparar_strings(const void *a, const void *b) {
    const char *s1 = *(const char **)a;
    const char *s2 = *(const char **)b;

    if (strlen(s1) < strlen(s2)) return -1;
    if (strlen(s1) > strlen(s2)) return 1;
    return 0;
}

int resolver(char **strings, int quantidade) {
    qsort(strings, quantidade, sizeof(char *), comparar_strings);

    const char *base = strings[0];
    int n = (int)strlen(base);

    //variaveis
    int *d1 = malloc(n * sizeof(int));
    int *d2 = malloc(n * sizeof(int));

    ll *pot1 = malloc((n + 1) * sizeof(ll));
    ll *pot2 = malloc((n + 1) * sizeof(ll));

    HashString *hashes = malloc(quantidade * sizeof(HashString));

    if (!d1 || !d2 || !pot1 || !pot2 || !hashes) {
        free(d1);
        free(d2);
        free(pot1);
        free(pot2);
        free(hashes);
        return 0;
    }

    //entrada
    manacher(base, n, d1, d2);

    pot1[0] = 1;
    pot2[0] = 1;

    for (int i = 1; i <= n; i++) {
        pot1[i] = pot1[i - 1] * BASE % MOD1;
        pot2[i] = pot2[i - 1] * BASE % MOD2;
    }

    //desenvolvimento
    for (int k = 0; k < quantidade; k++) {
        int m = (int)strlen(strings[k]);

        hashes[k].pref1 = calloc(m + 1, sizeof(ll));
        hashes[k].pref2 = calloc(m + 1, sizeof(ll));

        if (!hashes[k].pref1 || !hashes[k].pref2) {
            for (int j = 0; j <= k; j++) {
                free(hashes[j].pref1);
                free(hashes[j].pref2);
            }

            free(hashes);
            free(d1);
            free(d2);
            free(pot1);
            free(pot2);
            return 0;
        }

        for (int i = 0; i < m; i++) {
            int valor = strings[k][i] - 'a' + 1;

            hashes[k].pref1[i + 1] =
                (hashes[k].pref1[i] * BASE + valor) % MOD1;

            hashes[k].pref2[i + 1] =
                (hashes[k].pref2[i] * BASE + valor) % MOD2;
        }
    }

    // Busca binária para comprimentos ímpares
    int esq = 1;
    int dir = (n + 1) / 2;
    int melhorImpar = 0;

    while (esq <= dir) {
        int meio = (esq + dir) / 2;
        int L = 2 * meio - 1;

        if (existe(L, 0, n, d1, d2, strings,
                   quantidade, hashes, pot1, pot2)) {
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

        if (existe(L, 1, n, d1, d2, strings,
                   quantidade, hashes, pot1, pot2)) {
            melhorPar = L;
            esq = meio + 1;
        } else {
            dir = meio - 1;
        }
    }

    //saida
    for (int k = 0; k < quantidade; k++) {
        free(hashes[k].pref1);
        free(hashes[k].pref2);
    }

    free(hashes);
    free(d1);
    free(d2);
    free(pot1);
    free(pot2);

    return melhorImpar > melhorPar ? melhorImpar : melhorPar;
}

int main(void) {
    //variaveis
    int n;

    //entrada
    while (scanf("%d", &n) == 1) {
        if (n <= 0) {
            return 0;
        }

        char **strings = malloc(n * sizeof(char *));

        if (!strings) {
            return 1;
        }

        int erro = 0;

        for (int i = 0; i < n; i++) {
            strings[i] = malloc(100005 * sizeof(char));

            if (!strings[i] || scanf("%100004s", strings[i]) != 1) {
                erro = 1;
                break;
            }
        }

        if (erro) {
            for (int i = 0; i < n; i++) {
                free(strings[i]);
            }

            free(strings);
            break;
        }

        //desenvolvimento
        int resposta = resolver(strings, n);

        //saida
        printf("%d\n", resposta);

        for (int i = 0; i < n; i++) {
            free(strings[i]);
        }

        free(strings);
    }

    return 0;
}