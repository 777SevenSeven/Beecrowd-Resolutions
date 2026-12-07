/*
 * Beecrowd | 1377 - Recuperador de Arquivos
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1377
 */

using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    //desenvolvimento
    static long ContarSubstrings(string s)
    {
        List<Dictionary<char, int>> transicoes =
            new List<Dictionary<char, int>>();

        List<int> tamanho = new List<int>();
        List<int> link = new List<int>();
        List<int> ocorrencias = new List<int>();

        transicoes.Add(new Dictionary<char, int>());
        tamanho.Add(0);
        link.Add(-1);
        ocorrencias.Add(0);

        int ultimo = 0;

        foreach (char caractere in s)
        {
            int atual = transicoes.Count;

            transicoes.Add(new Dictionary<char, int>());
            tamanho.Add(tamanho[ultimo] + 1);
            link.Add(0);
            ocorrencias.Add(1);

            int p = ultimo;

            while (p != -1 && !transicoes[p].ContainsKey(caractere))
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
                    int clone = transicoes.Count;

                    transicoes.Add(
                        new Dictionary<char, int>(transicoes[q])
                    );

                    tamanho.Add(tamanho[p] + 1);
                    link.Add(link[q]);
                    ocorrencias.Add(0);

                    while (
                        p != -1 &&
                        transicoes[p].ContainsKey(caractere) &&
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
        int[] ordem = Enumerable.Range(0, tamanho.Count)
            .OrderBy(v => tamanho[v])
            .ToArray();

        // Propagação das ocorrências
        for (int i = ordem.Length - 1; i >= 0; i--)
        {
            int v = ordem[i];
            int pai = link[v];

            if (pai != -1)
                ocorrencias[pai] += ocorrencias[v];
        }

        // Contagem das substrings
        long resposta = 0;

        for (int v = 1; v < tamanho.Count; v++)
        {
            if (ocorrencias[v] >= 2)
            {
                resposta += tamanho[v] - tamanho[link[v]];
            }
        }

        return resposta;
    }

    static void Main()
    {
        //variaveis
        string linha;

        //entrada
        while ((linha = Console.ReadLine()) != null)
        {
            linha = linha.Trim();

            if (linha.Length == 0 || linha == "*")
                break;

            //desenvolvimento
            long resposta = ContarSubstrings(linha);

            //saida
            Console.WriteLine(resposta);
        }
    }
}