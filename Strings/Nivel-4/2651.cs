/*
 * Beecrowd | 2651 - Link Bolado
 * Categoria: Strings | Nível 4 | Assunto: String Matching
 * Link: https://judge.beecrowd.com/pt/problems/view/2651
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string nome = Console.ReadLine();

        // DESENVOLVIMENTO
        bool encontrado = nome.IndexOf(
            "zelda",
            StringComparison.OrdinalIgnoreCase
        ) >= 0;

        // SAÍDA
        if (encontrado)
            Console.WriteLine("Link Bolado");
        else
            Console.WriteLine("Link Tranquilo");
    }
}