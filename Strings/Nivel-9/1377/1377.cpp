/*
 * Beecrowd | 1377 - Recuperador de Arquivos
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1377
 */

#include <iostream>
#include <vector>
#include <unordered_map>
#include <algorithm>
#include <string>
using namespace std;

long long contarSubstrings(const string& s)
{
    //variaveis
    vector<unordered_map<char, int>> transicoes;
    vector<int> tamanho;
    vector<int> link;
    vector<int> ocorrencias;

    transicoes.emplace_back();
    tamanho.push_back(0);
    link.push_back(-1);
    ocorrencias.push_back(0);

    int ultimo = 0;

    //desenvolvimento
    for (char caractere : s)
    {
        int atual = transicoes.size();

        transicoes.emplace_back();
        tamanho.push_back(tamanho[ultimo] + 1);
        link.push_back(0);
        ocorrencias.push_back(1);

        int p = ultimo;

        while (p != -1 && transicoes[p].find(caractere) == transicoes[p].end())
        {
            transicoes[p][caractere] = atual;
            p = link[p];
        }

        if (p == -1)
        {
            link[atual] = 0;
        }
        else
        {
            int q = transicoes[p][caractere];

            if (tamanho[p] + 1 == tamanho[q])
            {
                link[atual] = q;
            }
            else
            {
                int clone = transicoes.size();

                transicoes.push_back(transicoes[q]);
                tamanho.push_back(tamanho[p] + 1);
                link.push_back(link[q]);
                ocorrencias.push_back(0);

                while (
                    p != -1 &&
                    transicoes[p].find(caractere) != transicoes[p].end() &&
                    transicoes[p][caractere] == q
                )
                {
                    transicoes[p][caractere] = clone;
                    p = link[p];
                }

                link[q] = clone;
                link[atual] = clone;
            }
        }

        ultimo = atual;
    }

    // Ordenação dos estados por tamanho
    vector<int> ordem(tamanho.size());

    for (int i = 0; i < (int)ordem.size(); i++)
        ordem[i] = i;

    sort(ordem.begin(), ordem.end(), [&](int a, int b)
    {
        return tamanho[a] < tamanho[b];
    });

    // Propagação das ocorrências
    for (int i = (int)ordem.size() - 1; i >= 0; i--)
    {
        int v = ordem[i];
        int pai = link[v];

        if (pai != -1)
            ocorrencias[pai] += ocorrencias[v];
    }

    // Contagem das substrings
    long long resposta = 0;

    for (int v = 1; v < (int)tamanho.size(); v++)
    {
        if (ocorrencias[v] >= 2)
        {
            resposta += tamanho[v] - tamanho[link[v]];
        }
    }

    return resposta;
}

int main()
{
    //variaveis
    string linha;

    //entrada
    while (getline(cin, linha))
    {
        if (linha.empty() || linha == "*")
            break;

        //desenvolvimento
        long long resposta = contarSubstrings(linha);

        //saida
        cout << resposta << '\n';
    }

    return 0;
}