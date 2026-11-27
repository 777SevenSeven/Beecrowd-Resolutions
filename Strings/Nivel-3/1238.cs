/*
 * Beecrowd | 1238 - Combinador
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1238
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
            string[] entrada = Console.ReadLine().Split(' ');

            string a = entrada[0];
            string b = entrada[1];

            // DESENVOLVIMENTO
            StringBuilder resultado = new StringBuilder();

            int menor = Math.Min(a.Length, b.Length);

            for (int i = 0; i < menor; i++)
            {
                resultado.Append(a[i]);
                resultado.Append(b[i]);
            }

            resultado.Append(a.Substring(menor));
            resultado.Append(b.Substring(menor));

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}