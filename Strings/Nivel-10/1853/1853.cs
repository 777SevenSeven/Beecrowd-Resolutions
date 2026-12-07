/*
 * Beecrowd | 1853 - O Jogo da Confiança de Daenerys
 * Categoria: Strings | Nível 10 | Assunto: Aho-Corasick, Grundy Number…
 * Link: https://judge.beecrowd.com/pt/problems/view/1853
 */

using System;
using System.Collections.Generic;
using System.Linq;

//variaveis
class Program
{
    static string Resolver(
        string[] adjetivos,
        string[] strings,
        int[] limites,
        int L)
    {
        // Trie
        List<int[]> filhos = new List<int[]>();
        List<int> falha = new List<int>();
        List<bool> proibido = new List<bool>();

        filhos.Add(Enumerable.Repeat(-1, L).ToArray());
        falha.Add(0);
        proibido.Add(false);

        foreach (string palavra in adjetivos)
        {
            int estado = 0;

            foreach (char c in palavra)
            {
                int letra = c - 'a';

                if (filhos[estado][letra] == -1)
                {
                    filhos[estado][letra] = filhos.Count;

                    filhos.Add(Enumerable.Repeat(-1, L).ToArray());
                    falha.Add(0);
                    proibido.Add(false);
                }

                estado = filhos[estado][letra];
            }

            proibido[estado] = true;
        }

        // Aho-Corasick
        Queue<int> fila = new Queue<int>();

        for (int letra = 0; letra < L; letra++)
        {
            int proximo = filhos[0][letra];

            if (proximo == -1)
            {
                filhos[0][letra] = 0;
            }
            else
            {
                fila.Enqueue(proximo);
            }
        }

        while (fila.Count > 0)
        {
            int estado = fila.Dequeue();

            if (proibido[falha[estado]])
            {
                proibido[estado] = true;
            }

            for (int letra = 0; letra < L; letra++)
            {
                int proximo = filhos[estado][letra];

                if (proximo == -1)
                {
                    filhos[estado][letra] =
                        filhos[falha[estado]][letra];
                }
                else
                {
                    falha[proximo] =
                        filhos[falha[estado]][letra];

                    fila.Enqueue(proximo);
                }
            }
        }

        int quantidade = filhos.Count;

        // Grundy por estado do automato e quantidade de letras adicionadas
        int maxF = limites.Max();

        int[,] grundy = new int[quantidade, maxF + 1];

        for (int restantes = 1; restantes <= maxF; restantes++)
        {
            for (int estado = 0; estado < quantidade; estado++)
            {
                if (proibido[estado])
                {
                    continue;
                }

                bool[] vistos = new bool[L + 1];

                for (int letra = 0; letra < L; letra++)
                {
                    int proximo = filhos[estado][letra];

                    int valor;

                    if (proibido[proximo])
                    {
                        valor = 0;
                    }
                    else
                    {
                        valor = grundy[proximo, restantes - 1];
                    }

                    if (valor <= L)
                    {
                        vistos[valor] = true;
                    }
                }

                int g = 0;

                while (g <= L && vistos[g])
                {
                    g++;
                }

                grundy[estado, restantes] = g;
            }
        }

        // XOR dos Grundy de cada string
        int xorTotal = 0;

        for (int i = 0; i < strings.Length; i++)
        {
            string s = strings[i];
            int limite = limites[i];

            int estado = 0;

            foreach (char c in s)
            {
                estado = filhos[estado][c - 'a'];
            }

            xorTotal ^= grundy[estado, limite];
        }

        return xorTotal != 0 ? "Tyrion" : "Daenerys";
    }

    //entrada
    static void Main()
    {
        string entrada = Console.In.ReadToEnd();

        string[] dados = entrada.Split(
            (char[])null,
            StringSplitOptions.RemoveEmptyEntries
        );

        int posicao = 0;
        List<string> saida = new List<string>();

        //desenvolvimento
        while (posicao < dados.Length)
        {
            int D = int.Parse(dados[posicao]);
            int L = int.Parse(dados[posicao + 1]);
            posicao += 2;

            string[] adjetivos = new string[D];

            for (int i = 0; i < D; i++)
            {
                adjetivos[i] = dados[posicao++];
            }

            int S = int.Parse(dados[posicao++]);

            string[] strings = new string[S];
            int[] limites = new int[S];

            for (int i = 0; i < S; i++)
            {
                strings[i] = dados[posicao++];
                limites[i] = int.Parse(dados[posicao++]);
            }

            saida.Add(
                Resolver(adjetivos, strings, limites, L)
            );
        }

        //saida
        Console.WriteLine(string.Join("\n", saida));
    }
}