/*
 * Beecrowd | 3347 - Ancestralidade
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/3347
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string[] entrada = Console.ReadLine().Split(' ');

        int n = int.Parse(entrada[0]);
        int p = int.Parse(entrada[1]);

        string[] populacoes = new string[p];

        for (int i = 0; i < p; i++)
        {
            populacoes[i] = Console.ReadLine();
        }

        string genoma = Console.ReadLine();

        // DESENVOLVIMENTO
        int[] melhorTamanho = new int[n];
        int[] melhorId = new int[n];

        for (int i = 0; i < p; i++)
        {
            int sequencia = 0;

            for (int j = n - 1; j >= 0; j--)
            {
                if (genoma[j] == populacoes[i][j])
                {
                    sequencia++;
                }
                else
                {
                    sequencia = 0;
                }

                if (sequencia > melhorTamanho[j])
                {
                    melhorTamanho[j] = sequencia;
                    melhorId[j] = i + 1;
                }
            }
        }

        // SAÍDA
        StringBuilder resultado = new StringBuilder();

        int posicao = 0;

        while (posicao < n)
        {
            int tamanho = melhorTamanho[posicao];

            if (tamanho == 0)
            {
                resultado.Append(genoma[posicao]);
                resultado.Append(" -1");
                resultado.AppendLine();

                posicao++;
            }
            else
            {
                resultado.Append(genoma.Substring(posicao, tamanho));
                resultado.Append(" ");
                resultado.Append(melhorId[posicao]);
                resultado.AppendLine();

                posicao += tamanho;
            }
        }

        Console.Write(resultado.ToString());
    }
}