/*
 * Beecrowd | 1406 - Jukebox
 * Categoria: Strings | Nível 10 | Assunto: PD
 * Link: https://judge.beecrowd.com/pt/problems/view/1406
 */

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>

#define INF 1000000000
#define MAX_HASH 100003

typedef struct {
    char *texto;
    uint64_t mascara;
    int proximo;
} EntradaHash;

typedef struct {
    EntradaHash *entradas;
    int *baldes;
    int quantidade;
    int capacidade;
} TabelaHash;

typedef struct {
    char **dados;
    int quantidade;
    int capacidade;
} ListaStrings;

typedef struct {
    int *dados;
    int quantidade;
} ListaInteiros;

TabelaHash ocorrenciasTitulos;
TabelaHash ocorrenciasArtistas;

ListaStrings *substringsTitulos;
ListaStrings *substringsArtistas;

uint64_t mascaraTitulos;
int quantidadeGrupos;
int n;

char **titulos;
char **nomesArtistas;
ListaInteiros *membros;

//variaveis

// Hash
unsigned long hashString(const char *s)
{
    unsigned long hash = 5381;
    int c;

    while ((c = (unsigned char)*s++))
        hash = ((hash << 5) + hash) + c;

    return hash % MAX_HASH;
}

void inicializarTabela(TabelaHash *tabela)
{
    tabela->quantidade = 0;
    tabela->capacidade = 128;

    tabela->entradas = malloc(
        tabela->capacidade * sizeof(EntradaHash)
    );

    tabela->baldes = malloc(MAX_HASH * sizeof(int));

    for (int i = 0; i < MAX_HASH; i++)
        tabela->baldes[i] = -1;
}

void inserirMascara(TabelaHash *tabela, const char *texto, uint64_t bit)
{
    unsigned long hash = hashString(texto);

    int atual = tabela->baldes[hash];

    while (atual != -1)
    {
        if (strcmp(tabela->entradas[atual].texto, texto) == 0)
        {
            tabela->entradas[atual].mascara |= bit;
            return;
        }

        atual = tabela->entradas[atual].proximo;
    }

    if (tabela->quantidade == tabela->capacidade)
    {
        tabela->capacidade *= 2;

        tabela->entradas = realloc(
            tabela->entradas,
            tabela->capacidade * sizeof(EntradaHash)
        );
    }

    int id = tabela->quantidade++;

    tabela->entradas[id].texto = malloc(strlen(texto) + 1);
    strcpy(tabela->entradas[id].texto, texto);

    tabela->entradas[id].mascara = bit;
    tabela->entradas[id].proximo = tabela->baldes[hash];

    tabela->baldes[hash] = id;
}

uint64_t buscarMascara(TabelaHash *tabela, const char *texto)
{
    unsigned long hash = hashString(texto);

    int atual = tabela->baldes[hash];

    while (atual != -1)
    {
        if (strcmp(tabela->entradas[atual].texto, texto) == 0)
            return tabela->entradas[atual].mascara;

        atual = tabela->entradas[atual].proximo;
    }

    return 0;
}

void liberarTabela(TabelaHash *tabela)
{
    for (int i = 0; i < tabela->quantidade; i++)
        free(tabela->entradas[i].texto);

    free(tabela->entradas);
    free(tabela->baldes);
}

// Listas de strings
void inicializarListaStrings(ListaStrings *lista)
{
    lista->quantidade = 0;
    lista->capacidade = 16;

    lista->dados = malloc(
        lista->capacidade * sizeof(char *)
    );
}

void adicionarString(ListaStrings *lista, const char *texto)
{
    if (lista->quantidade == lista->capacidade)
    {
        lista->capacidade *= 2;

        lista->dados = realloc(
            lista->dados,
            lista->capacidade * sizeof(char *)
        );
    }

    lista->dados[lista->quantidade] = malloc(strlen(texto) + 1);
    strcpy(lista->dados[lista->quantidade], texto);

    lista->quantidade++;
}

void liberarListaStrings(ListaStrings *lista)
{
    for (int i = 0; i < lista->quantidade; i++)
        free(lista->dados[i]);

    free(lista->dados);
}

int compararStrings(const void *a, const void *b)
{
    const char *s1 = *(const char **)a;
    const char *s2 = *(const char **)b;

    int l1 = (int)strlen(s1);
    int l2 = (int)strlen(s2);

    return (l1 > l2) - (l1 < l2);
}

// Geração de substrings
void gerarSubstrings(
    const char *texto,
    ListaStrings *lista,
    TabelaHash *tabela,
    uint64_t bit
)
{
    int tamanho = (int)strlen(texto);

    inicializarListaStrings(lista);

    for (int inicio = 0; inicio < tamanho; inicio++)
    {
        for (int fim = inicio + 1; fim <= tamanho; fim++)
        {
            int comprimento = fim - inicio;

            char *substring = malloc(comprimento + 1);

            memcpy(substring, texto + inicio, comprimento);
            substring[comprimento] = '\0';

            adicionarString(lista, substring);
            inserirMascara(tabela, substring, bit);

            free(substring);
        }
    }

    qsort(
        lista->dados,
        lista->quantidade,
        sizeof(char *),
        compararStrings
    );
}

// Menor título
int menorTitulo(int i, uint64_t artistasAtivos, uint64_t artistaExcluido)
{
    uint64_t bit = 1ULL << i;
    uint64_t outrosTitulos = mascaraTitulos ^ bit;

    artistasAtivos &= ~artistaExcluido;

    for (int j = 0; j < substringsTitulos[i].quantidade; j++)
    {
        char *substring = substringsTitulos[i].dados[j];

        if (buscarMascara(&ocorrenciasTitulos, substring) & outrosTitulos)
            continue;

        if (buscarMascara(&ocorrenciasArtistas, substring) & artistasAtivos)
            continue;

        return (int)strlen(substring);
    }

    return INF;
}

// Menor título ou artista
int menorComArtista(int i, uint64_t artistasAtivos, int grupo)
{
    uint64_t bit = 1ULL << i;

    int melhor = menorTitulo(
        i,
        artistasAtivos,
        1ULL << grupo
    );

    uint64_t outrosTitulos = mascaraTitulos ^ bit;
    uint64_t outrosArtistas = artistasAtivos & ~(1ULL << grupo);

    for (int j = 0; j < substringsArtistas[grupo].quantidade; j++)
    {
        char *substring = substringsArtistas[grupo].dados[j];

        int tamanho = (int)strlen(substring);

        if (tamanho >= melhor)
            break;

        if (buscarMascara(&ocorrenciasTitulos, substring) & outrosTitulos)
            continue;

        if (buscarMascara(&ocorrenciasArtistas, substring) & outrosArtistas)
            continue;

        melhor = tamanho;
        break;
    }

    return melhor;
}

int resolver(char **titulosEntrada, char **artistasEntrada, int quantidade)
{
    //variaveis
    n = quantidade;
    titulos = titulosEntrada;

    mascaraTitulos = (1ULL << n) - 1ULL;

    nomesArtistas = malloc(n * sizeof(char *));
    int *grupos = malloc(n * sizeof(int));

    quantidadeGrupos = 0;

    //entrada

    // Identificação dos artistas distintos
    for (int i = 0; i < n; i++)
    {
        int grupo = -1;

        for (int j = 0; j < quantidadeGrupos; j++)
        {
            if (strcmp(nomesArtistas[j], artistasEntrada[i]) == 0)
            {
                grupo = j;
                break;
            }
        }

        if (grupo == -1)
        {
            grupo = quantidadeGrupos++;

            nomesArtistas[grupo] = malloc(strlen(artistasEntrada[i]) + 1);
            strcpy(nomesArtistas[grupo], artistasEntrada[i]);
        }

        grupos[i] = grupo;
    }

    membros = malloc(quantidadeGrupos * sizeof(ListaInteiros));

    for (int i = 0; i < quantidadeGrupos; i++)
    {
        membros[i].quantidade = 0;
        membros[i].dados = malloc(n * sizeof(int));
    }

    for (int i = 0; i < n; i++)
    {
        int grupo = grupos[i];

        membros[grupo].dados[membros[grupo].quantidade++] = i;
    }

    inicializarTabela(&ocorrenciasTitulos);
    inicializarTabela(&ocorrenciasArtistas);

    substringsTitulos = malloc(n * sizeof(ListaStrings));

    substringsArtistas = malloc(
        quantidadeGrupos * sizeof(ListaStrings)
    );

    //desenvolvimento

    // Substrings dos títulos
    for (int i = 0; i < n; i++)
    {
        gerarSubstrings(
            titulos[i],
            &substringsTitulos[i],
            &ocorrenciasTitulos,
            1ULL << i
        );
    }

    // Substrings dos artistas
    for (int grupo = 0; grupo < quantidadeGrupos; grupo++)
    {
        gerarSubstrings(
            nomesArtistas[grupo],
            &substringsArtistas[grupo],
            &ocorrenciasArtistas,
            1ULL << grupo
        );
    }

    int resposta = INF;

    // Enumeração dos artistas ativos
    uint64_t limite = 1ULL << quantidadeGrupos;

    for (uint64_t artistasAtivos = 0; artistasAtivos < limite; artistasAtivos++)
    {
        int *custos = malloc(n * sizeof(int));

        for (int i = 0; i < n; i++)
            custos[i] = menorTitulo(i, artistasAtivos, 0);

        int total = 0;
        int valido = 1;

        for (int grupo = 0; grupo < quantidadeGrupos; grupo++)
        {
            ListaInteiros *musicas = &membros[grupo];

            int artistaAtivo =
                (artistasAtivos & (1ULL << grupo)) != 0;

            if (!artistaAtivo)
            {
                for (int j = 0; j < musicas->quantidade; j++)
                {
                    int i = musicas->dados[j];

                    if (custos[i] == INF)
                    {
                        valido = 0;
                        break;
                    }

                    total += custos[i];
                }

                if (!valido)
                    break;

                continue;
            }

            int impossiveis = 0;

            for (int j = 0; j < musicas->quantidade; j++)
            {
                int i = musicas->dados[j];

                if (custos[i] == INF)
                    impossiveis++;
            }

            if (impossiveis > 1)
            {
                valido = 0;
                break;
            }

            int melhorGrupo = INF;

            for (int j = 0; j < musicas->quantidade; j++)
            {
                int i = musicas->dados[j];

                if (impossiveis > 0 && custos[i] != INF)
                    continue;

                int custoArtista = menorComArtista(
                    i,
                    artistasAtivos,
                    grupo
                );

                if (custoArtista == INF)
                    continue;

                int custoOutros = 0;

                for (int k = 0; k < musicas->quantidade; k++)
                {
                    int outro = musicas->dados[k];

                    if (outro != i)
                        custoOutros += custos[outro];
                }

                int custo = custoArtista + custoOutros;

                if (custo < melhorGrupo)
                    melhorGrupo = custo;
            }

            if (melhorGrupo == INF)
            {
                valido = 0;
                break;
            }

            total += melhorGrupo;
        }

        if (valido && total < resposta)
            resposta = total;

        free(custos);
    }

    //saida

    for (int i = 0; i < n; i++)
        liberarListaStrings(&substringsTitulos[i]);

    for (int i = 0; i < quantidadeGrupos; i++)
    {
        liberarListaStrings(&substringsArtistas[i]);
        free(membros[i].dados);
        free(nomesArtistas[i]);
    }

    liberarTabela(&ocorrenciasTitulos);
    liberarTabela(&ocorrenciasArtistas);

    free(substringsTitulos);
    free(substringsArtistas);
    free(membros);
    free(nomesArtistas);
    free(grupos);

    return resposta;
}

int main()
{
    //variaveis
    int quantidade;

    //entrada
    while (scanf("%d", &quantidade) == 1 && quantidade != 0)
    {
        char **titulosEntrada = malloc(quantidade * sizeof(char *));
        char **artistasEntrada = malloc(quantidade * sizeof(char *));

        for (int i = 0; i < quantidade; i++)
        {
            char buffer[10005];

            scanf("%10004s", buffer);

            titulosEntrada[i] = malloc(strlen(buffer) + 1);
            strcpy(titulosEntrada[i], buffer);

            scanf("%10004s", buffer);

            artistasEntrada[i] = malloc(strlen(buffer) + 1);
            strcpy(artistasEntrada[i], buffer);
        }

        //desenvolvimento
        printf("%d\n", resolver(
            titulosEntrada,
            artistasEntrada,
            quantidade
        ));

        //saida
        for (int i = 0; i < quantidade; i++)
        {
            free(titulosEntrada[i]);
            free(artistasEntrada[i]);
        }

        free(titulosEntrada);
        free(artistasEntrada);
    }

    return 0;
}