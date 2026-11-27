/*
 * Beecrowd | 2174 - Coleção de Pomekon
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/2174
 */

using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        HashSet<string> pomekons = new HashSet<string>();

        // DESENVOLVIMENTO
        for (int i = 0; i < n; i++)
        {
            string nome = Console.ReadLine();

            pomekons.Add(nome);
        }

        int faltam = 151 - pomekons.Count;

        // SAÍDA
        Console.WriteLine("Falta(m) " + faltam + " pomekon(s).");
    }
}