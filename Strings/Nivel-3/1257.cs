/*
 * Beecrowd | 1257 - Array Hash
 * Categoria: Strings | Nível 3 | Assunto: String, Hashing
 * Link: https://judge.beecrowd.com/pt/problems/view/1257
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        for (int caso = 0; caso < n; caso++)
        {
            int l = int.Parse(Console.ReadLine());
            int hash = 0;

            // DESENVOLVIMENTO
            for (int i = 0; i < l; i++)
            {
                string linha = Console.ReadLine();

                for (int j = 0; j < linha.Length; j++)
                {
                    int posicaoAlfabeto = linha[j] - 'A';

                    hash += posicaoAlfabeto + i + j;
                }
            }

            // SAÍDA
            Console.WriteLine(hash);
        }
    }
}
