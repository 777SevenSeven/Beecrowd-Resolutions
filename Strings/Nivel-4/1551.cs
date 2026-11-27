/*
 * Beecrowd | 1551 - Frase Completa
 * Categoria: Strings | Nível 4 | Assunto: String, Contagem
 * Link: https://judge.beecrowd.com/pt/problems/view/1551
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
            string frase = Console.ReadLine();

            // DESENVOLVIMENTO
            bool[] letras = new bool[26];
            int quantidade = 0;

            foreach (char c in frase)
            {
                if (c >= 'a' && c <= 'z')
                {
                    int indice = c - 'a';

                    if (!letras[indice])
                    {
                        letras[indice] = true;
                        quantidade++;
                    }
                }
            }

            // SAÍDA
            if (quantidade == 26)
                Console.WriteLine("frase completa");
            else if (quantidade >= 13)
                Console.WriteLine("frase quase completa");
            else
                Console.WriteLine("frase mal elaborada");
        }
    }
}