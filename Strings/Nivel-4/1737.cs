/*
 * Beecrowd | 1737 - Etaoin Shrdlu
 * Categoria: Strings | Nível 4 | Assunto: Força Bruta
 * Link: https://judge.beecrowd.com/pt/problems/view/1737
 */

using System;
using System.Collections.Generic;
using System.Globalization;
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

            StringBuilder texto = new StringBuilder();

            for (int i = 0; i < n; i++)
            {
                texto.Append(Console.ReadLine());
            }

            // DESENVOLVIMENTO
            string conteudo = texto.ToString();

            Dictionary<int, int> frequencias =
                new Dictionary<int, int>();

            int totalDigrafos = conteudo.Length - 1;

            for (int i = 0; i < totalDigrafos; i++)
            {
                int chave = conteudo[i] * 128 + conteudo[i + 1];

                if (frequencias.ContainsKey(chave))
                    frequencias[chave]++;
                else
                    frequencias[chave] = 1;
            }

            List<KeyValuePair<int, int>> lista =
                new List<KeyValuePair<int, int>>(frequencias);

            lista.Sort((a, b) =>
            {
                // Maior frequência primeiro.
                int comparacao = b.Value.CompareTo(a.Value);

                // Empate: ordem ASCII.
                if (comparacao == 0)
                    comparacao = a.Key.CompareTo(b.Key);

                return comparacao;
            });

            // SAÍDA
            int limite = Math.Min(5, lista.Count);

            for (int i = 0; i < limite; i++)
            {
                int chave = lista[i].Key;
                int quantidade = lista[i].Value;

                char primeiro = (char)(chave / 128);
                char segundo = (char)(chave % 128);

                double relativa =
                    (double)quantidade / totalDigrafos;

                string digrafo = new string(
                    new char[] { primeiro, segundo }
                );

                Console.WriteLine(
                    digrafo + " " +
                    quantidade + " " +
                    relativa.ToString("F6", CultureInfo.InvariantCulture)
                );
            }

            Console.WriteLine();
        }
    }
}