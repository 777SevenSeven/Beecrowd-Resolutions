/*
 * Beecrowd | 1255 - Frequência de Letras
 * Categoria: Strings | Nível 3 | Assunto: String, Contagem de frequên…
 * Link: https://judge.beecrowd.com/pt/problems/view/1255
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        for (int caso = 0; caso < n; caso++)
        {
            string texto = Console.ReadLine();

            // DESENVOLVIMENTO
            int[] frequencias = new int[26];

            foreach (char c in texto)
            {
                char letra = char.ToLower(c);

                if (letra >= 'a' && letra <= 'z')
                {
                    frequencias[letra - 'a']++;
                }
            }

            int maiorFrequencia = 0;

            for (int i = 0; i < 26; i++)
            {
                if (frequencias[i] > maiorFrequencia)
                    maiorFrequencia = frequencias[i];
            }

            // SAÍDA
            StringBuilder resultado = new StringBuilder();

            for (int i = 0; i < 26; i++)
            {
                if (frequencias[i] == maiorFrequencia)
                    resultado.Append((char)('a' + i));
            }

            Console.WriteLine(resultado.ToString());
        }
    }
}