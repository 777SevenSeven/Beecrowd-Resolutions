/*
 * Beecrowd | 1239 - Atalhos Bloggo
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1239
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

            bool italico = false;
            bool negrito = false;

            foreach (char c in linha)
            {
                if (c == '_')
                {
                    if (!italico)
                        resultado.Append("<i>");
                    else
                        resultado.Append("</i>");

                    italico = !italico;
                }
                else if (c == '*')
                {
                    if (!negrito)
                        resultado.Append("<b>");
                    else
                        resultado.Append("</b>");

                    negrito = !negrito;
                }
                else
                {
                    resultado.Append(c);
                }
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}