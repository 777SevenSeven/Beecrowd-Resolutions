/*
 * Beecrowd | 1276 - Faixa de Letras
 * Categoria: Strings | Nível 3 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1276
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
            bool[] letras = new bool[26];

            foreach (char c in linha)
            {
                if (c >= 'a' && c <= 'z')
                {
                    letras[c - 'a'] = true;
                }
            }

            // DESENVOLVIMENTO
            StringBuilder resultado = new StringBuilder();

            int i = 0;
            bool primeiraFaixa = true;

            while (i < 26)
            {
                if (!letras[i])
                {
                    i++;
                    continue;
                }

                int inicio = i;

                // Procura o final da sequência consecutiva
                while (i + 1 < 26 && letras[i + 1])
                {
                    i++;
                }

                int fim = i;

                // SAÍDA
                if (!primeiraFaixa)
                {
                    resultado.Append(", ");
                }

                resultado.Append((char)('a' + inicio));
                resultado.Append(':');
                resultado.Append((char)('a' + fim));

                primeiraFaixa = false;
                i++;
            }

            Console.WriteLine(resultado.ToString());
        }
    }
}