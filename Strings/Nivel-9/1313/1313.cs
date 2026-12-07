/*
 * Beecrowd | 1313 - Dicionário Portuñol
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1313
 */

using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        //variaveis
        string linha;
        List<string> saida = new List<string>();

        //entrada
        while ((linha = Console.ReadLine()) != null)
        {
            string[] dados = linha.Split(
                new char[] { ' ', '\t' },
                StringSplitOptions.RemoveEmptyEntries
            );

            int p = int.Parse(dados[0]);
            int s = int.Parse(dados[1]);

            if (p == 0 && s == 0)
                break;

            //desenvolvimento
            List<Dictionary<char, int>> triePrefixos =
                new List<Dictionary<char, int>>();

            List<Dictionary<char, int>> trieSufixos =
                new List<Dictionary<char, int>>();

            triePrefixos.Add(new Dictionary<char, int>());
            trieSufixos.Add(new Dictionary<char, int>());

            long[] inicio = new long[26];

            for (int i = 0; i < p; i++)
            {
                string palavra = Console.ReadLine().Trim();
                int no = 0;

                foreach (char c in palavra)
                {
                    if (!triePrefixos[no].ContainsKey(c))
                    {
                        triePrefixos[no][c] = triePrefixos.Count;
                        triePrefixos.Add(new Dictionary<char, int>());
                    }

                    no = triePrefixos[no][c];
                }
            }

            for (int i = 0; i < s; i++)
            {
                string palavra = Console.ReadLine().Trim();
                int no = 0;
                int profundidade = 0;

                for (int j = palavra.Length - 1; j >= 0; j--)
                {
                    char c = palavra[j];

                    if (!trieSufixos[no].ContainsKey(c))
                    {
                        trieSufixos[no][c] = trieSufixos.Count;
                        trieSufixos.Add(new Dictionary<char, int>());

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

            long quantidadeSufixos = trieSufixos.Count - 1;
            long resposta = 0;

            Stack<Tuple<int, int>> pilha =
                new Stack<Tuple<int, int>>();

            pilha.Push(new Tuple<int, int>(0, 0));

            while (pilha.Count > 0)
            {
                Tuple<int, int> atual = pilha.Pop();

                int no = atual.Item1;
                int profundidade = atual.Item2;

                if (profundidade > 0)
                    resposta += quantidadeSufixos;

                foreach (KeyValuePair<char, int> par in triePrefixos[no])
                {
                    char c = par.Key;
                    int filho = par.Value;

                    if (profundidade > 0)
                        resposta -= inicio[c - 'a'];

                    pilha.Push(
                        new Tuple<int, int>(filho, profundidade + 1)
                    );
                }
            }

            saida.Add(resposta.ToString());
        }

        //saida
        Console.WriteLine(string.Join("\n", saida));
    }
}