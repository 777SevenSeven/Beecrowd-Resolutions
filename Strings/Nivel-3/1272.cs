/*
 * Beecrowd | 1272 - Mensagem Oculta
 * Categoria: Strings | Nível 3 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1272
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
            string linha = Console.ReadLine();
            StringBuilder mensagem = new StringBuilder();

            // DESENVOLVIMENTO
            bool inicioPalavra = true;

            foreach (char c in linha)
            {
                if (c != ' ' && inicioPalavra)
                {
                    mensagem.Append(c);
                }

                inicioPalavra = (c == ' ');
            }

            // SAÍDA
            Console.WriteLine(mensagem.ToString());
        }
    }
}