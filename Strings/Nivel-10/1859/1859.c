/*
 * Beecrowd | 1859 - Arqueologia Congelante
 * Categoria: Strings | Nível 10 | Assunto: Sufixos, corte mínimo
 * Link: https://judge.beecrowd.com/pt/problems/view/1859
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#include <limits.h>

//variaveis
#define MOD1 1000000007LL
#define MOD2 1000000009LL
#define BASE 911382323LL

typedef struct {
    uint64_t chave;
    int *indices;
    int quantidade;
    int capacidade;
    int usado;
} EntradaHash;

typedef struct {
    EntradaHash *dados;
    int quantidade;
    int capacidade;
} TabelaHash;

typedef struct {
    int a;
    int b;
} Par;

//desenvolvimento
long long potencia(long long base, int expoente, long long modulo) {
    long long resultado = 1;

    while (expoente > 0) {
        if (expoente & 1)
            resultado = (resultado * base) % modulo;

        base = (base * base) % modulo;
        expoente >>= 1;
    }

    return resultado;
}

uint64_t criarChave(long long h1, long long h2) {
    return ((uint64_t)h1 << 32) | (uint64_t)h2;
}

void inicializarTabela(TabelaHash *t) {
    t->quantidade = 0;
    t->capacidade = 16;

    t->dados = (EntradaHash *)calloc(
        t->capacidade, sizeof(EntradaHash)
    );
}

uint64_t misturar(uint64_t x) {
    x ^= x >> 30;
    x *= 0xbf58476d1ce4e5b9ULL;
    x ^= x >> 27;
    x *= 0x94d049bb133111ebULL;
    x ^= x >> 31;

    return x;
}

void redimensionarTabela(TabelaHash *t);

EntradaHash *buscarEntrada(TabelaHash *t, uint64_t chave) {
    int mascara = t->capacidade - 1;
    int pos = (int)(misturar(chave) & mascara);

    while (t->dados[pos].usado) {
        if (t->dados[pos].chave == chave)
            return &t->dados[pos];

        pos = (pos + 1) & mascara;
    }

    return NULL;
}

void adicionarIndice(EntradaHash *e, int indice) {
    if (e->quantidade == e->capacidade) {
        e->capacidade = e->capacidade == 0 ? 4 : e->capacidade * 2;

        e->indices = (int *)realloc(
            e->indices,
            e->capacidade * sizeof(int)
        );
    }

    e->indices[e->quantidade++] = indice;
}

void redimensionarTabela(TabelaHash *t) {
    EntradaHash *antigos = t->dados;
    int capacidadeAntiga = t->capacidade;

    t->capacidade *= 2;
    t->dados = (EntradaHash *)calloc(
        t->capacidade, sizeof(EntradaHash)
    );

    for (int i = 0; i < capacidadeAntiga; i++) {
        if (!antigos[i].usado)
            continue;

        uint64_t chave = antigos[i].chave;
        int mascara = t->capacidade - 1;
        int pos = (int)(misturar(chave) & mascara);

        while (t->dados[pos].usado)
            pos = (pos + 1) & mascara;

        t->dados[pos] = antigos[i];
    }

    free(antigos);
}

void inserirHash(TabelaHash *t, uint64_t chave, int indice) {
    if ((t->quantidade + 1) * 10 >= t->capacidade * 7)
        redimensionarTabela(t);

    int mascara = t->capacidade - 1;
    int pos = (int)(misturar(chave) & mascara);

    while (t->dados[pos].usado) {
        if (t->dados[pos].chave == chave) {
            adicionarIndice(&t->dados[pos], indice);
            return;
        }

        pos = (pos + 1) & mascara;
    }

    t->dados[pos].usado = 1;
    t->dados[pos].chave = chave;
    t->dados[pos].quantidade = 0;
    t->dados[pos].capacidade = 0;
    t->dados[pos].indices = NULL;

    adicionarIndice(&t->dados[pos], indice);
    t->quantidade++;
}

void liberarTabela(TabelaHash *t) {
    for (int i = 0; i < t->capacidade; i++) {
        if (t->dados[i].usado)
            free(t->dados[i].indices);
    }

    free(t->dados);
}

uint64_t *hashesCirculares(const char *s, int k, int *quantidade) {
    int n = (int)strlen(s);

    char *texto = (char *)malloc((n + k) * sizeof(char));

    memcpy(texto, s, n);
    memcpy(texto + n, s, k - 1);
    texto[n + k - 1] = '\0';

    long long h1 = 0;
    long long h2 = 0;

    for (int i = 0; i < k; i++) {
        int c = (unsigned char)texto[i];

        h1 = (h1 * BASE + c) % MOD1;
        h2 = (h2 * BASE + c) % MOD2;
    }

    long long pot1 = potencia(BASE, k - 1, MOD1);
    long long pot2 = potencia(BASE, k - 1, MOD2);

    uint64_t *resultado = (uint64_t *)malloc(
        n * sizeof(uint64_t)
    );

    int total = 0;

    resultado[total++] = criarChave(h1, h2);

    for (int i = 1; i < n; i++) {
        int antigo = (unsigned char)texto[i - 1];
        int novo = (unsigned char)texto[i + k - 1];

        // Hash 1: reduzir antes de multiplicar pela BASE
        long long removido1 = (antigo * pot1) % MOD1;
        long long parcial1 = (h1 - removido1 + MOD1) % MOD1;

        h1 = (parcial1 * BASE + novo) % MOD1;

        // Hash 2: reduzir antes de multiplicar pela BASE
        long long removido2 = (antigo * pot2) % MOD2;
        long long parcial2 = (h2 - removido2 + MOD2) % MOD2;

        h2 = (parcial2 * BASE + novo) % MOD2;

        resultado[total++] = criarChave(h1, h2);
    }

    free(texto);

    // Remover hashes repetidos
    for (int i = 0; i < total; i++) {
        for (int j = i + 1; j < total;) {
            if (resultado[i] == resultado[j]) {
                resultado[j] = resultado[--total];
            } else {
                j++;
            }
        }
    }

    *quantidade = total;
    return resultado;
}

int compararUInt64(const void *a, const void *b) {
    uint64_t x = *(const uint64_t *)a;
    uint64_t y = *(const uint64_t *)b;

    if (x < y) return -1;
    if (x > y) return 1;

    return 0;
}

int compararPar(const void *a, const void *b) {
    const Par *x = (const Par *)a;
    const Par *y = (const Par *)b;

    if (x->a != y->a)
        return x->a - y->a;

    return x->b - y->b;
}

int parExiste(Par *pares, int quantidade, int a, int b) {
    Par alvo;
    alvo.a = a;
    alvo.b = b;

    int esquerda = 0;
    int direita = quantidade - 1;

    while (esquerda <= direita) {
        int meio = (esquerda + direita) / 2;

        int cmp = compararPar(&pares[meio], &alvo);

        if (cmp == 0)
            return 1;

        if (cmp < 0)
            esquerda = meio + 1;
        else
            direita = meio - 1;
    }

    return 0;
}

int corteMinimo(long long **grafo, int n) {
    if (n <= 1)
        return 0;

    int *vertices = (int *)malloc(n * sizeof(int));

    for (int i = 0; i < n; i++)
        vertices[i] = i;

    int quantidade = n;
    long long melhor = LLONG_MAX;

    while (quantidade > 1) {
        int *usados = (int *)calloc(n, sizeof(int));
        long long *pesos = (long long *)calloc(n, sizeof(long long));

        int anterior = -1;

        for (int passo = 0; passo < quantidade; passo++) {
            int escolhido = -1;

            for (int i = 0; i < quantidade; i++) {
                int v = vertices[i];

                if (!usados[v] &&
                    (escolhido == -1 || pesos[v] > pesos[escolhido])) {
                    escolhido = v;
                }
            }

            if (passo == quantidade - 1) {
                if (pesos[escolhido] < melhor)
                    melhor = pesos[escolhido];

                if (melhor == 0) {
                    free(usados);
                    free(pesos);
                    free(vertices);
                    return 0;
                }

                for (int i = 0; i < quantidade; i++) {
                    int v = vertices[i];

                    if (v != escolhido && v != anterior) {
                        grafo[anterior][v] += grafo[escolhido][v];
                        grafo[v][anterior] = grafo[anterior][v];
                    }
                }

                for (int i = 0; i < quantidade; i++) {
                    if (vertices[i] == escolhido) {
                        for (int j = i; j < quantidade - 1; j++)
                            vertices[j] = vertices[j + 1];

                        break;
                    }
                }

                quantidade--;
                break;
            }

            usados[escolhido] = 1;
            anterior = escolhido;

            for (int i = 0; i < quantidade; i++) {
                int v = vertices[i];

                if (!usados[v])
                    pesos[v] += grafo[escolhido][v];
            }
        }

        free(usados);
        free(pesos);
    }

    free(vertices);

    return (int)melhor;
}

int resolver(char **strings, int n, int P) {
    int *tamanhos = (int *)malloc(n * sizeof(int));

    for (int i = 0; i < n; i++)
        tamanhos[i] = (int)strlen(strings[i]);

    if (P == 0) {
        free(tamanhos);
        return n - 1;
    }

    long long **grafo = (long long **)malloc(n * sizeof(long long *));

    for (int i = 0; i < n; i++)
        grafo[i] = (long long *)calloc(n, sizeof(long long));

    // Agrupar pares pelo comprimento necessário
    int *comprimentos = (int *)malloc(n * n * sizeof(int));

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int minimo = tamanhos[i] < tamanhos[j] ?
                         tamanhos[i] : tamanhos[j];

            comprimentos[i * n + j] = (minimo * P + 99) / 100;
        }
    }

    int maxK = 0;

    for (int i = 0; i < n * n; i++) {
        if (comprimentos[i] > maxK)
            maxK = comprimentos[i];
    }

    int *contagem = (int *)calloc(maxK + 1, sizeof(int));

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++)
            contagem[comprimentos[i * n + j]]++;
    }

    Par **grupos = (Par **)malloc((maxK + 1) * sizeof(Par *));
    int *posicoes = (int *)calloc(maxK + 1, sizeof(int));

    for (int k = 0; k <= maxK; k++) {
        grupos[k] = (Par *)malloc(
            contagem[k] * sizeof(Par)
        );
    }

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int k = comprimentos[i * n + j];

            grupos[k][posicoes[k]].a = i;
            grupos[k][posicoes[k]].b = j;

            posicoes[k]++;
        }
    }

    // Processar cada comprimento
    for (int k = 0; k <= maxK; k++) {
        int qtdPares = contagem[k];

        if (qtdPares == 0)
            continue;

        if (k == 0) {
            for (int i = 0; i < qtdPares; i++) {
                int a = grupos[k][i].a;
                int b = grupos[k][i].b;

                grafo[a][b] = 1;
                grafo[b][a] = 1;
            }

            continue;
        }

        TabelaHash tabela;
        inicializarTabela(&tabela);

        for (int i = 0; i < n; i++) {
            if (tamanhos[i] < k)
                continue;

            int qtdHashes;

            uint64_t *hashes = hashesCirculares(
                strings[i], k, &qtdHashes
            );

            for (int j = 0; j < qtdHashes; j++)
                inserirHash(&tabela, hashes[j], i);

            free(hashes);
        }

        qsort(
            grupos[k],
            qtdPares,
            sizeof(Par),
            compararPar
        );

        for (int i = 0; i < tabela.capacidade; i++) {
            EntradaHash *e = &tabela.dados[i];

            if (!e->usado || e->quantidade < 2)
                continue;

            for (int a = 0; a < e->quantidade; a++) {
                int u = e->indices[a];

                for (int b = a + 1; b < e->quantidade; b++) {
                    int v = e->indices[b];

                    if (parExiste(grupos[k], qtdPares, u, v)) {
                        grafo[u][v] = 1;
                        grafo[v][u] = 1;
                    }
                }
            }
        }

        liberarTabela(&tabela);
    }

    int resposta = corteMinimo(grafo, n);

    for (int i = 0; i < n; i++)
        free(grafo[i]);

    free(grafo);
    free(tamanhos);
    free(comprimentos);
    free(contagem);
    free(posicoes);

    for (int k = 0; k <= maxK; k++)
        free(grupos[k]);

    free(grupos);

    return resposta;
}

//entrada
int main(void) {
    int n, P;

    while (scanf("%d %d", &n, &P) == 2) {
        char **strings = (char **)malloc(n * sizeof(char *));

        for (int i = 0; i < n; i++) {
            strings[i] = (char *)malloc(100005 * sizeof(char));
            scanf("%100004s", strings[i]);
        }

        int resposta = resolver(strings, n, P);

        printf("%d\n", resposta);

        for (int i = 0; i < n; i++)
            free(strings[i]);

        free(strings);
    }

    return 0;
}