/*
 * Beecrowd | 1273 - Justificador
 * Categoria: Strings | Nível 3 | Assunto: Ad Hoc, C++ setw
 * Link: https://judge.beecrowd.com/pt/problems/view/1273
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n;
        bool primeiroCaso = true;

        while (true)
        {
            n = int.Parse(Console.ReadLine());

            if (n == 0)
                break;

            string[] palavras = new string[n];
            int maiorTamanho = 0;

            for (int i = 0; i < n; i++)
            {
                palavras[i] = Console.ReadLine();

                if (palavras[i].Length > maiorTamanho)
                {
                    maiorTamanho = palavras[i].Length;
                }
            }

            // DESENVOLVIMENTO
            if (!primeiroCaso)
            {
                Console.WriteLine();
            }

            primeiroCaso = false;

            // SAÍDA
            foreach (string palavra in palavras)
            {
                int espacos = maiorTamanho - palavra.Length;

                Console.WriteLine(
                    new string(' ', espacos) + palavra
                );
            }
        }
    }
}