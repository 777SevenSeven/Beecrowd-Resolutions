/*
 * Beecrowd | 1332 - Um-Dois-Três
 * Categoria: Strings | Nível 2 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1332
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        for (int i = 0; i < n; i++)
        {
            string palavra = Console.ReadLine();

            // DESENVOLVIMENTO
            if (palavra.Length == 5)
            {
                // SAÍDA
                Console.WriteLine(3);
            }
            else
            {
                string um = "one";
                int iguais = 0;

                for (int j = 0; j < 3; j++)
                {
                    if (palavra[j] == um[j])
                    {
                        iguais++;
                    }
                }

                // SAÍDA
                if (iguais >= 2)
                    Console.WriteLine(1);
                else
                    Console.WriteLine(2);
            }
        }
    }
}