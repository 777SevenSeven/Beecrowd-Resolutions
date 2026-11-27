/*
 * Beecrowd | 2150 - Vogais Alienígenas
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2150
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string vogais;

        while ((vogais = Console.ReadLine()) != null)
        {
            string frase = Console.ReadLine();

            if (frase == null)
                break;

            // DESENVOLVIMENTO
            int quantidade = 0;

            foreach (char c in frase)
            {
                if (vogais.IndexOf(c) >= 0)
                    quantidade++;
            }

            // SAÍDA
            Console.WriteLine(quantidade);
        }
    }
}