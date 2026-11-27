/*
 * Beecrowd | 2557 - R+L=J
 * Categoria: Strings | Nível 2 | Assunto: Parsing
 * Link: https://judge.beecrowd.com/pt/problems/view/2557
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string linha;

        while ((linha = Console.ReadLine()) != null)
        {
            string[] partes = linha.Split('+');

            string r = partes[0];
            string[] segundaParte = partes[1].Split('=');

            string l = segundaParte[0];
            string j = segundaParte[1];

            // DESENVOLVIMENTO
            int resultado;

            if (r == "R")
            {
                resultado = int.Parse(j) - int.Parse(l);
            }
            else if (l == "L")
            {
                resultado = int.Parse(j) - int.Parse(r);
            }
            else
            {
                resultado = int.Parse(r) + int.Parse(l);
            }

            // SAÍDA
            Console.WriteLine(resultado);
        }
    }
}