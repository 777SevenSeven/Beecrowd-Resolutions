/*
 * Beecrowd | 1868 - Espiral Quadrada
 * Categoria: Strings | Nível 2
 * Link: https://judge.beecrowd.com/pt/problems/view/1868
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
            int n = int.Parse(linha);

            if (n == 0)
                break;

            // DESENVOLVIMENTO
            char[,] matriz = new char[n, n];

            for (int i = 0; i < n; i++)
            {
                for (int j = 0; j < n; j++)
                {
                    matriz[i, j] = 'O';
                }
            }

            StringBuilder saida = new StringBuilder();

            int x = n / 2;
            int y = n / 2;

            matriz[x, y] = 'X';

            int visitados = 1;
            int total = n * n;

            // Direita, cima, esquerda e baixo
            int[] dx = { 0, -1, 0, 1 };
            int[] dy = { 1, 0, -1, 0 };

            // Imprime o quadro inicial
            AdicionarQuadro(saida, matriz, n);

            int tamanho = 1;

            while (visitados < total)
            {
                for (int direcao = 0; direcao < 4 && visitados < total; direcao++)
                {
                    for (int passo = 0; passo < tamanho && visitados < total; passo++)
                    {
                        matriz[x, y] = 'O';

                        x += dx[direcao];
                        y += dy[direcao];

                        matriz[x, y] = 'X';

                        visitados++;

                        AdicionarQuadro(saida, matriz, n);
                    }

                    if (direcao % 2 == 1)
                    {
                        tamanho++;
                    }
                }
            }

            // SAÍDA
            Console.Write(saida.ToString());
        }
    }

    static void AdicionarQuadro(StringBuilder saida, char[,] matriz, int n)
    {
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                saida.Append(matriz[i, j]);
            }

            saida.Append('\n');
        }

        saida.Append("@\n");
    }
}