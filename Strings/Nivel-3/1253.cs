/*
 * Beecrowd | 1253 - Cifra de César
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1253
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
            string mensagem = Console.ReadLine();
            int deslocamento = int.Parse(Console.ReadLine());

            // DESENVOLVIMENTO
            StringBuilder resultado = new StringBuilder();

            foreach (char c in mensagem)
            {
                int letra = c - 'A';

                letra = (letra - deslocamento + 26) % 26;

                resultado.Append((char)('A' + letra));
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}