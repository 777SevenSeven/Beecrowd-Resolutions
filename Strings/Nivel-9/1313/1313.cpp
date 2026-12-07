/*
 * Beecrowd | 1313 - Dicionário Portuñol
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1313
 */

#include <iostream>
#include <vector>
#include <string>
#include <map>
#include <stack>
using namespace std;

int main()
{
    //variaveis
    int p, s;

    //entrada
    while (cin >> p >> s)
    {
        if (p == 0 && s == 0)
            break;

        //desenvolvimento
        vector<map<char, int>> triePrefixos(1);
        vector<map<char, int>> trieSufixos(1);

        long long inicio[26] = {0};

        for (int i = 0; i < p; i++)
        {
            string palavra;
            cin >> palavra;

            int no = 0;

            for (char c : palavra)
            {
                if (triePrefixos[no].find(c) == triePrefixos[no].end())
                {
                    triePrefixos[no][c] = triePrefixos.size();
                    triePrefixos.push_back(map<char, int>());
                }

                no = triePrefixos[no][c];
            }
        }

        for (int i = 0; i < s; i++)
        {
            string palavra;
            cin >> palavra;

            int no = 0;
            int profundidade = 0;

            for (int j = palavra.length() - 1; j >= 0; j--)
            {
                char c = palavra[j];

                if (trieSufixos[no].find(c) == trieSufixos[no].end())
                {
                    trieSufixos[no][c] = trieSufixos.size();
                    trieSufixos.push_back(map<char, int>());

                    profundidade++;

                    if (profundidade >= 2)
                        inicio[c - 'a']++;
                }
                else
                {
                    no = trieSufixos[no][c];
                    profundidade++;
                    continue;
                }

                no = trieSufixos[no][c];
            }
        }

        long long quantidadeSufixos = trieSufixos.size() - 1;
        long long resposta = 0;

        stack<pair<int, int>> pilha;
        pilha.push({0, 0});

        while (!pilha.empty())
        {
            pair<int, int> atual = pilha.top();
            pilha.pop();

            int no = atual.first;
            int profundidade = atual.second;

            if (profundidade > 0)
                resposta += quantidadeSufixos;

            for (auto par : triePrefixos[no])
            {
                char c = par.first;
                int filho = par.second;

                if (profundidade > 0)
                    resposta -= inicio[c - 'a'];

                pilha.push({filho, profundidade + 1});
            }
        }

        //saida
        cout << resposta << '\n';
    }

    return 0;
}