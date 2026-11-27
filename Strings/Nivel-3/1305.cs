/*
 * Beecrowd | 1305 - Arredondamento por Valor de Corte
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1305
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string num;

        while ((num = Console.ReadLine()) != null)
        {
            string cutoff = Console.ReadLine();

            // DESENVOLVIMENTO
            string[] partes = num.Split('.');

            string parteInteira = partes[0];
            string parteDecimal = partes.Length > 1 ? partes[1] : "";

            // Completa a parte decimal com zeros à direita
            parteDecimal = parteDecimal.PadRight(cutoff.Length - 2, '0');

            // Compara as partes decimais como números inteiros
            int comparacao = string.CompareOrdinal(
                parteDecimal,
                cutoff.Substring(2)
            );

            int resultado = int.Parse(parteInteira == "" ? "0" : parteInteira);

            if (comparacao > 0)
            {
                resultado++;
            }

            // SAÍDA
            Console.WriteLine(resultado);
        }
    }
}