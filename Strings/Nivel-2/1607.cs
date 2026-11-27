/*
 * Beecrowd | 1607 - Avance as Letras
 * Categoria: Strings | Nível 2
 * Link: https://judge.beecrowd.com/pt/problems/view/1607
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int t = int.Parse(Console.ReadLine());

        for (int caso = 0; caso < t; caso++)
        {
            string[] entrada = Console.ReadLine().Split(' ');

            string a = entrada[0];
            string b = entrada[1];

            // DESENVOLVIMENTO
            long total = 0;

            for (int i = 0; i < a.Length; i++)
            {
                int avancos = (b[i] - a[i] + 26) % 26;
                total += avancos;
            }

            // SAÍDA
            Console.WriteLine(total);
        }
    }
}
