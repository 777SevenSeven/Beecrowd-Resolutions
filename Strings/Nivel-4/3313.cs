/*
 * Beecrowd | 3313 - Jogo de Palavras
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3313
 */

using System;
using System.Text;

class Program
{
    // Encontra o índice da menor ou maior rotação
    static int EncontrarRotacao(string s, bool maior)
    {
        int n = s.Length;
        int i = 0;
        int j = 1;
        int k = 0;

        while (i < n && j < n && k < n)
        {
            char a = s[(i + k) % n];
            char b = s[(j + k) % n];

            if (a == b)
            {
                k++;
                continue;
            }

            bool eliminarI = maior ? a < b : a > b;

            if (eliminarI)
            {
                i = i + k + 1;
                if (i == j)
                    i++;
            }
            else
            {
                j = j + k + 1;
                if (i == j)
                    j++;
            }

            k = 0;
        }

        return Math.Min(i, j);
    }

    // Monta a rotação a partir de um índice
    static string Rotacionar(string s, int inicio)
    {
        return s.Substring(inicio) + s.Substring(0, inicio);
    }

    static void Main()
    {
        // ENTRADA
        string linha;
        int caso = 1;

        while ((linha = Console.ReadLine()) != null && linha != "*")
        {
            // DESENVOLVIMENTO
            int indiceMenor = EncontrarRotacao(linha, false);
            int indiceMaior = EncontrarRotacao(linha, true);

            string menor = Rotacionar(linha, indiceMenor);
            string maior = Rotacionar(linha, indiceMaior);

            // SAÍDA
            Console.WriteLine("Caso " + caso + ": " + menor + " " + maior);

            caso++;
        }
    }
}