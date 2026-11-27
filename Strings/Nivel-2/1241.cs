/*
 * Beecrowd | 1241 - Encaixa ou Não II
 * Categoria: Strings | Nível 2 | Assunto: String, Big Number
 * Link: https://judge.beecrowd.com/pt/problems/view/1241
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
            string[] entrada = Console.ReadLine().Split(' ');

            string a = entrada[0];
            string b = entrada[1];

            // DESENVOLVIMENTO
            bool encaixa = true;

            if (b.Length > a.Length)
            {
                encaixa = false;
            }
            else
            {
                int inicio = a.Length - b.Length;

                for (int i = 0; i < b.Length; i++)
                {
                    if (a[inicio + i] != b[i])
                    {
                        encaixa = false;
                        break;
                    }
                }
            }

            // SAÍDA
            Console.WriteLine(encaixa ? "encaixa" : "nao encaixa");
        }
    }
}