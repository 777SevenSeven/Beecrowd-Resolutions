/*
 * Beecrowd | 1516 - Imagem
 * Categoria: Strings | Nível 3 | Assunto: Ad-hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1516
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        while (true)
        {
            string[] dimensoes = Console.ReadLine().Split(' ');

            int n = int.Parse(dimensoes[0]);
            int m = int.Parse(dimensoes[1]);

            if (n == 0 && m == 0)
                break;

            string[] imagem = new string[n];

            for (int i = 0; i < n; i++)
            {
                imagem[i] = Console.ReadLine();
            }

            string[] novasDimensoes = Console.ReadLine().Split(' ');

            int a = int.Parse(novasDimensoes[0]);
            int b = int.Parse(novasDimensoes[1]);

            // DESENVOLVIMENTO
            int repeticoesVerticais = a / n;
            int repeticoesHorizontais = b / m;

            for (int i = 0; i < n; i++)
            {
                StringBuilder linhaRedimensionada = new StringBuilder();

                foreach (char c in imagem[i])
                {
                    for (int j = 0; j < repeticoesHorizontais; j++)
                    {
                        linhaRedimensionada.Append(c);
                    }
                }

                // SAÍDA
                for (int j = 0; j < repeticoesVerticais; j++)
                {
                    Console.WriteLine(linhaRedimensionada.ToString());
                }
            }

            Console.WriteLine();
        }
    }
}