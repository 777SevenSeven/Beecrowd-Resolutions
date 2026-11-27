/*
 * Beecrowd | 1254 - Substituição de Tag
 * Categoria: Strings | Nível 4 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1254
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        string original;

        // ENTRADA
        while ((original = Console.ReadLine()) != null)
        {
            string substituta = Console.ReadLine();
            string texto = Console.ReadLine();

            // DESENVOLVIMENTO
            StringBuilder resultado = new StringBuilder();
            bool dentroTag = false;

            int i = 0;

            while (i < texto.Length)
            {
                char atual = texto[i];

                if (atual == '<')
                {
                    dentroTag = true;
                    resultado.Append(atual);
                    i++;
                }
                else if (atual == '>')
                {
                    dentroTag = false;
                    resultado.Append(atual);
                    i++;
                }
                else if (
                    dentroTag &&
                    i + original.Length <= texto.Length &&
                    string.Compare(
                        texto,
                        i,
                        original,
                        0,
                        original.Length,
                        StringComparison.OrdinalIgnoreCase
                    ) == 0
                )
                {
                    resultado.Append(substituta);
                    i += original.Length;
                }
                else
                {
                    resultado.Append(atual);
                    i++;
                }
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}