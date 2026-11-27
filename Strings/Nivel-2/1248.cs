/*
 * Beecrowd | 1248 - Plano de Dieta
 * Categoria: Strings | Nível 2 | Assunto: Ad Hoc, STL find e erase
 * Link: https://judge.beecrowd.com/pt/problems/view/1248
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        for (int caso = 0; caso < n; caso++)
        {
            string dieta = Console.ReadLine();
            string cafe = Console.ReadLine();
            string almoco = Console.ReadLine();

            int[] frequencias = new int[26];

            // DESENVOLVIMENTO
            foreach (char alimento in dieta)
            {
                frequencias[alimento - 'A']++;
            }

            bool trapaceou = false;

            string consumidos = cafe + almoco;

            foreach (char alimento in consumidos)
            {
                frequencias[alimento - 'A']--;

                if (frequencias[alimento - 'A'] < 0)
                {
                    trapaceou = true;
                    break;
                }
            }

            // SAÍDA
            if (trapaceou)
            {
                Console.WriteLine("CHEATER");
            }
            else
            {
                StringBuilder jantar = new StringBuilder();

                for (int i = 0; i < 26; i++)
                {
                    for (int j = 0; j < frequencias[i]; j++)
                    {
                        jantar.Append((char)('A' + i));
                    }
                }

                Console.WriteLine(jantar.ToString());
            }
        }
    }
}