/*
 * Beecrowd | 1581 - Conversa Internacional
 * Categoria: Strings | Nível 2 | Assunto: Comparacão de Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/1581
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
            int k = int.Parse(Console.ReadLine());

            string primeiroIdioma = Console.ReadLine();
            bool idiomasIguais = true;

            for (int i = 1; i < k; i++)
            {
                string idioma = Console.ReadLine();

                // DESENVOLVIMENTO
                if (idioma != primeiroIdioma)
                {
                    idiomasIguais = false;
                }
            }

            // SAÍDA
            if (idiomasIguais)
                Console.WriteLine(primeiroIdioma);
            else
                Console.WriteLine("ingles");
        }
    }
}