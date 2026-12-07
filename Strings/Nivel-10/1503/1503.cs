/*
 * Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
 * Categoria: Strings | Nível 10
 * Link: https://judge.beecrowd.com/pt/problems/view/1503
 */

using System;
using System.Collections.Generic;
using System.Text;

class Program
{
    const long MOD1 = 1000000007;
    const long MOD2 = 1000000009;
    const long BASE = 911382323;

    static void Manacher(string s, out int[] d1, out int[] d2)
    {
        //variaveis
        int n = s.Length;
        d1 = new int[n];
        d2 = new int[n];

        int esquerda = 0;
        int direita = -1;

        //desenvolvimento

        // Palindromos ímpares
        for (int i = 0; i < n; i++)
        {
            int k = i > direita
                ? 1
                : Math.Min(d1[esquerda + direita - i], direita - i + 1);

            while (i - k >= 0 && i + k < n &&
                   s[i - k] == s[i + k])
            {
                k++;
            }

            d1[i] = k;

            if (i + k - 1 > direita)
            {
                esquerda = i - k + 1;
                direita = i + k - 1;
            }
        }

        // Palindromos pares
        esquerda = 0;
        direita = -1;

        for (int i = 0; i < n; i++)
        {
            int k = i > direita
                ? 0
                : Math.Min(d2[esquerda + direita - i + 1],
                           direita - i + 1);

            while (i - k - 1 >= 0 && i + k < n &&
                   s[i - k - 1] == s[i + k])
            {
                k++;
            }

            d2[i] = k;

            if (i + k - 1 > direita)
            {
                esquerda = i - k;
                direita = i + k - 1;
            }
        }
    }

    static long HashSubstring(
        long[] prefixo,
        long[] potencias,
        int inicio,
        int tamanho,
        long modulo)
    {
        long resultado =
            (prefixo[inicio + tamanho] -
             prefixo[inicio] * potencias[tamanho] % modulo + modulo)
            % modulo;

        return resultado;
    }

    static long Chave(long h1, long h2)
    {
        return h1 * MOD2 + h2;
    }

    static bool Existe(
        int tamanho,
        string[] strings,
        int m,
        int n,
        int[] d1,
        int[] d2,
        long[][] prefixos1,
        long[][] prefixos2,
        long[] pot1,
        long[] pot2)
    {
        //variaveis
        HashSet<long> candidatos = new HashSet<long>();

        //desenvolvimento

        // Encontrar palíndromos na string base
        if (tamanho % 2 == 1)
        {
            int raio = tamanho / 2 + 1;

            for (int inicio = 0; inicio <= m - tamanho; inicio++)
            {
                int centro = inicio + tamanho / 2;

                if (d1[centro] < raio)
                    continue;

                long h1 = HashSubstring(
                    prefixos1[0], pot1, inicio, tamanho, MOD1
                );

                long h2 = HashSubstring(
                    prefixos2[0], pot2, inicio, tamanho, MOD2
                );

                candidatos.Add(Chave(h1, h2));
            }
        }
        else
        {
            int raio = tamanho / 2;

            for (int inicio = 0; inicio <= m - tamanho; inicio++)
            {
                int centro = inicio + raio;

                if (d2[centro] < raio)
                    continue;

                long h1 = HashSubstring(
                    prefixos1[0], pot1, inicio, tamanho, MOD1
                );

                long h2 = HashSubstring(
                    prefixos2[0], pot2, inicio, tamanho, MOD2
                );

                candidatos.Add(Chave(h1, h2));
            }
        }

        if (candidatos.Count == 0)
            return false;

        // Verificar candidatos nas demais strings
        for (int indice = 1; indice < n; indice++)
        {
            string s = strings[indice];
            int comprimento = s.Length;

            if (comprimento < tamanho)
                return false;

            long[] p1 = prefixos1[indice];
            long[] p2 = prefixos2[indice];

            long h1 = HashSubstring(
                p1, pot1, 0, tamanho, MOD1
            );

            long h2 = HashSubstring(
                p2, pot2, 0, tamanho, MOD2
            );

            HashSet<long> encontrados = new HashSet<long>();

            long chave = Chave(h1, h2);

            if (candidatos.Contains(chave))
                encontrados.Add(chave);

            long pow1 = pot1[tamanho - 1];
            long pow2 = pot2[tamanho - 1];

            for (int inicio = 1;
                 inicio <= comprimento - tamanho;
                 inicio++)
            {
                long valorSaida = s[inicio - 1] - 'a' + 1;
                long valorEntrada = s[inicio + tamanho - 1] - 'a' + 1;

                h1 = ((h1 - valorSaida * pow1 % MOD1 + MOD1)
                      * BASE + valorEntrada) % MOD1;

                h2 = ((h2 - valorSaida * pow2 % MOD2 + MOD2)
                      * BASE + valorEntrada) % MOD2;

                chave = Chave(h1, h2);

                if (candidatos.Contains(chave))
                {
                    encontrados.Add(chave);

                    if (encontrados.Count == candidatos.Count)
                        break;
                }
            }

            candidatos.IntersectWith(encontrados);

            if (candidatos.Count == 0)
                return false;
        }

        //saida
        return true;
    }

    static int Resolver(string[] strings)
    {
        //variaveis
        Array.Sort(strings, delegate(string a, string b)
        {
            return a.Length.CompareTo(b.Length);
        });

        string baseString = strings[0];
        int m = baseString.Length;
        int n = strings.Length;

        int[] d1;
        int[] d2;

        long[][] prefixos1 = new long[n][];
        long[][] prefixos2 = new long[n][];

        //entrada

        //desenvolvimento

        Manacher(baseString, out d1, out d2);

        // Hashes prefixados
        for (int i = 0; i < n; i++)
        {
            string s = strings[i];

            long[] h1 = new long[s.Length + 1];
            long[] h2 = new long[s.Length + 1];

            for (int j = 0; j < s.Length; j++)
            {
                long valor = s[j] - 'a' + 1;

                h1[j + 1] = (h1[j] * BASE + valor) % MOD1;
                h2[j + 1] = (h2[j] * BASE + valor) % MOD2;
            }

            prefixos1[i] = h1;
            prefixos2[i] = h2;
        }

        // Potências
        long[] pot1 = new long[m + 1];
        long[] pot2 = new long[m + 1];

        pot1[0] = 1;
        pot2[0] = 1;

        for (int i = 1; i <= m; i++)
        {
            pot1[i] = pot1[i - 1] * BASE % MOD1;
            pot2[i] = pot2[i - 1] * BASE % MOD2;
        }

        // Busca binária para tamanhos ímpares
        int melhorImpar = 0;
        int esquerda = 0;
        int direita = (m - 1) / 2;

        while (esquerda <= direita)
        {
            int meio = (esquerda + direita) / 2;
            int tamanho = 2 * meio + 1;

            if (Existe(
                tamanho, strings, m, n, d1, d2,
                prefixos1, prefixos2, pot1, pot2))
            {
                melhorImpar = tamanho;
                esquerda = meio + 1;
            }
            else
            {
                direita = meio - 1;
            }
        }

        // Busca binária para tamanhos pares
        int melhorPar = 0;
        esquerda = 1;
        direita = m / 2;

        while (esquerda <= direita)
        {
            int meio = (esquerda + direita) / 2;
            int tamanho = 2 * meio;

            if (Existe(
                tamanho, strings, m, n, d1, d2,
                prefixos1, prefixos2, pot1, pot2))
            {
                melhorPar = tamanho;
                esquerda = meio + 1;
            }
            else
            {
                direita = meio - 1;
            }
        }

        //saida
        return Math.Max(melhorImpar, melhorPar);
    }

    static void Main()
    {
        //variaveis
        string entrada = Console.In.ReadToEnd();
        string[] dados = entrada.Split(
            (char[])null,
            StringSplitOptions.RemoveEmptyEntries
        );

        int posicao = 0;
        StringBuilder saida = new StringBuilder();

        //entrada
        while (posicao < dados.Length)
        {
            int n = int.Parse(dados[posicao++]);

            string[] strings = new string[n];

            for (int i = 0; i < n; i++)
            {
                strings[i] = dados[posicao++];
            }

            //desenvolvimento
            saida.AppendLine(Resolver(strings).ToString());
        }

        //saida
        Console.Write(saida.ToString());
    }
}