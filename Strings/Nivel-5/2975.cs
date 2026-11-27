/*
 * Beecrowd | 2975 - Anel
 * Categoria: Strings | Nível 5
 * Link: https://judge.beecrowd.com/pt/problems/view/2975
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string s = Console.ReadLine().Trim();
        int n = s.Length;

        // DESENVOLVIMENTO

        // Algoritmo de Booth: encontra a maior rotação.
        string duplicada = s + s;

        int i = 0;
        int j = 1;
        int k = 0;

        while (i < n && j < n && k < n)
        {
            char a = duplicada[i + k];
            char b = duplicada[j + k];

            if (a == b)
            {
                k++;
            }
            else if (a < b)
            {
                i += k + 1;

                if (i <= j)
                    i = j + 1;

                k = 0;
            }
            else
            {
                j += k + 1;

                if (j <= i)
                    j = i + 1;

                k = 0;
            }
        }

        int melhor = Math.Min(i, j);

        // Calcula o menor período da string usando KMP.
        int[] pi = new int[n];

        for (int x = 1; x < n; x++)
        {
            int tamanho = pi[x - 1];

            while (tamanho > 0 && s[x] != s[tamanho])
                tamanho = pi[tamanho - 1];

            if (s[x] == s[tamanho])
                tamanho++;

            pi[x] = tamanho;
        }

        int periodo = n - pi[n - 1];

        if (n % periodo != 0)
            periodo = n;

        int quantidade = n / periodo;
        int menorIndice = (melhor % periodo) + 1;

        // SAÍDA
        Console.WriteLine($"{quantidade} {menorIndice}");
    }
}
