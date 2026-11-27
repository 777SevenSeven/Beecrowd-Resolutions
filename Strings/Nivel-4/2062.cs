/*
 * Beecrowd | 2062 - OBI URI
 * Categoria: Strings | Nível 4 | Assunto: Processamento de String
 * Link: https://judge.beecrowd.com/pt/problems/view/2062
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());
        string[] palavras = Console.ReadLine().Split(
            new char[] { ' ' },
            StringSplitOptions.RemoveEmptyEntries
        );

        // DESENVOLVIMENTO
        for (int i = 0; i < n; i++)
        {
            if (palavras[i].Length == 3)
            {
                if (palavras[i].StartsWith("OB"))
                    palavras[i] = "OBI";
                else if (palavras[i].StartsWith("UR"))
                    palavras[i] = "URI";
            }
        }

        // SAÍDA
        Console.WriteLine(string.Join(" ", palavras));
    }
}