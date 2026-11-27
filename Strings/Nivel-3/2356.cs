/*
 * Beecrowd | 2356 - Bactéria I
 * Categoria: Strings | Nível 3 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2356
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string dna;
        
        while ((dna = Console.ReadLine()) != null)
        {
            string resistencia = Console.ReadLine();

            // DESENVOLVIMENTO
            bool possuiCodigo = dna.Contains(resistencia);

            // SAÍDA
            if (possuiCodigo)
            {
                Console.WriteLine("Resistente");
            }
            else
            {
                Console.WriteLine("Nao resistente");
            }
        }
    }
}