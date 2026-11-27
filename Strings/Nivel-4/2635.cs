/*
 * Beecrowd | 2635 - Navegador Web
 * Categoria: Strings | Nível 4
 * Link: https://judge.beecrowd.com/pt/problems/view/2635
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string[] dados = Console.In.ReadToEnd().Split(
            (char[])null,
            StringSplitOptions.RemoveEmptyEntries
        );

        int posicao = 0;
        StringBuilder saida = new StringBuilder();

        while (posicao < dados.Length)
        {
            int n = int.Parse(dados[posicao++]);

            string[] palavras = new string[n];

            for (int i = 0; i < n; i++)
                palavras[i] = dados[posicao++];

            // DESENVOLVIMENTO
            Array.Sort(palavras, StringComparer.Ordinal);

            int q = int.Parse(dados[posicao++]);

            for (int i = 0; i < q; i++)
            {
                string consulta = dados[posicao++];

                int inicio = 0;
                int fim = n;

                // Busca binária pelo primeiro prefixo possível
                while (inicio < fim)
                {
                    int meio = (inicio + fim) / 2;

                    if (string.CompareOrdinal(
                        palavras[meio], consulta) < 0)
                    {
                        inicio = meio + 1;
                    }
                    else
                    {
                        fim = meio;
                    }
                }

                int quantidade = 0;
                int maior = 0;

                // Verifica as palavras que possuem o prefixo
                for (int j = inicio; j < n; j++)
                {
                    if (!palavras[j].StartsWith(
                        consulta, StringComparison.Ordinal))
                        break;

                    quantidade++;

                    if (palavras[j].Length > maior)
                        maior = palavras[j].Length;
                }

                // SAÍDA
                if (quantidade == 0)
                    saida.AppendLine("-1");
                else
                    saida.AppendLine(quantidade + " " + maior);
            }
        }

        Console.Write(saida.ToString());
    }
}