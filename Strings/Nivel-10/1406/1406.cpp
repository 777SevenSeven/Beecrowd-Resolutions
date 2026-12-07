/*
 * Beecrowd | 1406 - Jukebox
 * Categoria: Strings | Nível 10 | Assunto: PD
 * Link: https://judge.beecrowd.com/pt/problems/view/1406
 */

#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <algorithm>
#include <cstdint>

using namespace std;

const int INF = 1000000000;

int resolver(const vector<string>& titulos, const vector<string>& artistas)
{
    //variaveis
    int n = (int)titulos.size();

    vector<string> nomesArtistas;
    unordered_map<string, int> indiceArtista;

    for (const string& artista : artistas)
    {
        if (indiceArtista.find(artista) == indiceArtista.end())
        {
            indiceArtista[artista] = (int)nomesArtistas.size();
            nomesArtistas.push_back(artista);
        }
    }

    int quantidadeGrupos = (int)nomesArtistas.size();

    vector<int> grupos(n);

    for (int i = 0; i < n; i++)
        grupos[i] = indiceArtista[artistas[i]];

    vector<vector<int>> membros(quantidadeGrupos);

    for (int i = 0; i < n; i++)
        membros[grupos[i]].push_back(i);

    uint64_t mascaraTitulos = (1ULL << n) - 1ULL;

    unordered_map<string, uint64_t> ocorrenciasTitulos;
    unordered_map<string, uint64_t> ocorrenciasArtistas;

    vector<vector<string>> substringsTitulos(n);
    vector<vector<string>> substringsArtistas(quantidadeGrupos);

    //entrada

    //desenvolvimento

    // Substrings dos títulos
    for (int i = 0; i < n; i++)
    {
        unordered_set<string> conjunto;

        for (int inicio = 0; inicio < (int)titulos[i].size(); inicio++)
        {
            for (int fim = inicio + 1; fim <= (int)titulos[i].size(); fim++)
            {
                conjunto.insert(titulos[i].substr(inicio, fim - inicio));
            }
        }

        substringsTitulos[i].assign(conjunto.begin(), conjunto.end());

        sort(
            substringsTitulos[i].begin(),
            substringsTitulos[i].end(),
            [](const string& a, const string& b)
            {
                return a.size() < b.size();
            }
        );

        for (const string& substring : conjunto)
            ocorrenciasTitulos[substring] |= (1ULL << i);
    }

    // Substrings dos artistas
    for (int grupo = 0; grupo < quantidadeGrupos; grupo++)
    {
        const string& artista = nomesArtistas[grupo];

        unordered_set<string> conjunto;

        for (int inicio = 0; inicio < (int)artista.size(); inicio++)
        {
            for (int fim = inicio + 1; fim <= (int)artista.size(); fim++)
            {
                conjunto.insert(artista.substr(inicio, fim - inicio));
            }
        }

        substringsArtistas[grupo].assign(conjunto.begin(), conjunto.end());

        sort(
            substringsArtistas[grupo].begin(),
            substringsArtistas[grupo].end(),
            [](const string& a, const string& b)
            {
                return a.size() < b.size();
            }
        );

        for (const string& substring : conjunto)
            ocorrenciasArtistas[substring] |= (1ULL << grupo);
    }

    // Menor título
    auto menorTitulo = [&](int i, uint64_t artistasAtivos,
                           uint64_t artistaExcluido = 0ULL) -> int
    {
        uint64_t bit = 1ULL << i;
        uint64_t outrosTitulos = mascaraTitulos ^ bit;

        artistasAtivos &= ~artistaExcluido;

        for (const string& substring : substringsTitulos[i])
        {
            if (ocorrenciasTitulos[substring] & outrosTitulos)
                continue;

            auto it = ocorrenciasArtistas.find(substring);

            uint64_t ocorrencias = (it != ocorrenciasArtistas.end())
                ? it->second : 0ULL;

            if (ocorrencias & artistasAtivos)
                continue;

            return (int)substring.size();
        }

        return INF;
    };

    // Menor título ou artista
    auto menorComArtista = [&](int i, uint64_t artistasAtivos, int grupo) -> int
    {
        uint64_t bit = 1ULL << i;

        int melhor = menorTitulo(
            i,
            artistasAtivos,
            1ULL << grupo
        );

        uint64_t outrosTitulos = mascaraTitulos ^ bit;
        uint64_t outrosArtistas = artistasAtivos & ~(1ULL << grupo);

        for (const string& substring : substringsArtistas[grupo])
        {
            if ((int)substring.size() >= melhor)
                break;

            auto itT = ocorrenciasTitulos.find(substring);

            uint64_t ocorrenciasT = (itT != ocorrenciasTitulos.end())
                ? itT->second : 0ULL;

            if (ocorrenciasT & outrosTitulos)
                continue;

            auto itA = ocorrenciasArtistas.find(substring);

            uint64_t ocorrenciasA = (itA != ocorrenciasArtistas.end())
                ? itA->second : 0ULL;

            if (ocorrenciasA & outrosArtistas)
                continue;

            melhor = (int)substring.size();
            break;
        }

        return melhor;
    };

    int resposta = INF;

    // Enumera os artistas cujos campos serão mantidos
    uint64_t limite = 1ULL << quantidadeGrupos;

    for (uint64_t artistasAtivos = 0; artistasAtivos < limite; artistasAtivos++)
    {
        vector<int> custos(n);

        for (int i = 0; i < n; i++)
            custos[i] = menorTitulo(i, artistasAtivos);

        int total = 0;
        bool valido = true;

        for (int grupo = 0; grupo < quantidadeGrupos; grupo++)
        {
            const vector<int>& musicas = membros[grupo];

            bool artistaAtivo =
                (artistasAtivos & (1ULL << grupo)) != 0;

            if (!artistaAtivo)
            {
                for (int i : musicas)
                {
                    if (custos[i] == INF)
                    {
                        valido = false;
                        break;
                    }

                    total += custos[i];
                }

                if (!valido)
                    break;

                continue;
            }

            vector<int> impossiveis;

            for (int i : musicas)
            {
                if (custos[i] == INF)
                    impossiveis.push_back(i);
            }

            if (impossiveis.size() > 1)
            {
                valido = false;
                break;
            }

            const vector<int>& candidatos = impossiveis.empty()
                ? musicas : impossiveis;

            int melhorGrupo = INF;

            for (int i : candidatos)
            {
                int custoArtista = menorComArtista(
                    i,
                    artistasAtivos,
                    grupo
                );

                if (custoArtista == INF)
                    continue;

                int custoOutros = 0;

                for (int j : musicas)
                {
                    if (j != i)
                        custoOutros += custos[j];
                }

                melhorGrupo = min(
                    melhorGrupo,
                    custoArtista + custoOutros
                );
            }

            if (melhorGrupo == INF)
            {
                valido = false;
                break;
            }

            total += melhorGrupo;
        }

        if (valido)
            resposta = min(resposta, total);
    }

    //saida
    return resposta;
}

int main()
{
    //variaveis
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;

    //entrada
    while (cin >> n && n != 0)
    {
        vector<string> titulos(n);
        vector<string> artistas(n);

        for (int i = 0; i < n; i++)
            cin >> titulos[i] >> artistas[i];

        //desenvolvimento
        cout << resolver(titulos, artistas) << '\n';
    }

    //saida
    return 0;
}