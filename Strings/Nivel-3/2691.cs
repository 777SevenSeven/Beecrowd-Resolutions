/*
 * Beecrowd | 2691 - O Matemático
 * Categoria: Strings | Nível 3
 * Link: https://judge.beecrowd.com/pt/problems/view/2691
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        for (int caso = 0; caso < n; caso++)
        {
            string[] entrada = Console.ReadLine().Split('x');

            int x = int.Parse(entrada[0]);
            int y = int.Parse(entrada[1]);

            // DESENVOLVIMENTO E SAÍDA
            for (int i = 5; i <= 10; i++)
            {
                int resultadoX = x * i;
                int resultadoY = y * i;

                if (x == y)
                {
                    Console.WriteLine(x + " x " + i + " = " + resultadoX);
                }
                else
                {
                    Console.WriteLine(
                        x + " x " + i + " = " + resultadoX +
                        " && " +
                        y + " x " + i + " = " + resultadoY
                    );
                }
            }
        }
    }
}