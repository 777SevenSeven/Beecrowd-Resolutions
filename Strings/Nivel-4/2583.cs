/*
 * Beecrowd | 2583 - Chirrin Chirrion
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2583
 */

using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // ENTRADA
        int c = int.Parse(Console.ReadLine());

        for (int caso = 0; caso < c; caso++)
        {
            int n = int.Parse(Console.ReadLine());

            HashSet<string> coisas = new HashSet<string>();

            // DESENVOLVIMENTO
            for (int i = 0; i < n; i++)
            {
                string[] entrada = Console.ReadLine().Split(' ');

                string coisa = entrada[0];
                string comando = entrada[1];

                if (comando == "chirrin")
                {
                    coisas.Add(coisa);
                }
                else if (comando == "chirrion")
                {
                    coisas.Remove(coisa);
                }
            }

            // SAÍDA
            List<string> lista = new List<string>(coisas);
            lista.Sort(StringComparer.Ordinal);

            Console.WriteLine("TOTAL");

            foreach (string coisa in lista)
            {
                Console.WriteLine(coisa);
            }
        }
    }
}