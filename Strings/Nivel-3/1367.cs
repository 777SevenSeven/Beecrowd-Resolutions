/*
 * Beecrowd | 1367 - Ajude!
 * Categoria: Strings | Nível 3 | Assunto: Estruturas
 * Link: https://judge.beecrowd.com/pt/problems/view/1367
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n;

        while (true)
        {
            n = int.Parse(Console.ReadLine());

            if (n == 0)
                break;

            int[] penalidades = new int[26];
            bool[] resolvidos = new bool[26];

            int problemasResolvidos = 0;
            int tempoTotal = 0;

            // DESENVOLVIMENTO
            for (int i = 0; i < n; i++)
            {
                string[] entrada = Console.ReadLine().Split(' ');

                int problema = entrada[0][0] - 'A';
                int tempo = int.Parse(entrada[1]);
                string julgamento = entrada[2];

                if (julgamento == "incorrect")
                {
                    if (!resolvidos[problema])
                    {
                        penalidades[problema]++;
                    }
                }
                else if (julgamento == "correct")
                {
                    if (!resolvidos[problema])
                    {
                        resolvidos[problema] = true;
                        problemasResolvidos++;

                        tempoTotal += tempo + (penalidades[problema] * 20);
                    }
                }
            }

            // SAÍDA
            Console.WriteLine(problemasResolvidos + " " + tempoTotal);
        }
    }
}