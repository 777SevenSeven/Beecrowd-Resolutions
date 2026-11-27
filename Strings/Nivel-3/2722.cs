/*
 * Beecrowd | 2722 - Pegadinha de Evergreen
 * Categoria: Strings | Nível 3 | Assunto: Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/2722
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
            string primeira = Console.ReadLine();
            string segunda = Console.ReadLine();

            StringBuilder resultado = new StringBuilder();

            // DESENVOLVIMENTO
            for (int i = 0; i < primeira.Length; i += 2)
            {
                resultado.Append(primeira.Substring(i, 2));

                if (i < segunda.Length)
                {
                    int tamanho = Math.Min(2, segunda.Length - i);
                    resultado.Append(segunda.Substring(i, tamanho));
                }
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}