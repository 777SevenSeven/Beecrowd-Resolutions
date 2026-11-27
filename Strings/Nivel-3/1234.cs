/*
 * Beecrowd | 1234 - Sentença Dançante
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1234
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string linha;

        while ((linha = Console.ReadLine()) != null)
        {
            // DESENVOLVIMENTO
            StringBuilder resultado = new StringBuilder();

            bool maiuscula = true;

            foreach (char c in linha)
            {
                if (c == ' ')
                {
                    resultado.Append(c);
                }
                else
                {
                    if (maiuscula)
                        resultado.Append(char.ToUpper(c));
                    else
                        resultado.Append(char.ToLower(c));

                    maiuscula = !maiuscula;
                }
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}