/*
 * Beecrowd | 3261 - Replicação de Vírus
 * Categoria: Strings | Nível 3 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3261
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string antes = Console.ReadLine();
        string depois = Console.ReadLine();

        // DESENVOLVIMENTO
        int prefixo = 0;

        while (prefixo < antes.Length &&
               prefixo < depois.Length &&
               antes[prefixo] == depois[prefixo])
        {
            prefixo++;
        }

        int sufixo = 0;

        while (sufixo < antes.Length - prefixo &&
               sufixo < depois.Length - prefixo &&
               antes[antes.Length - 1 - sufixo] ==
               depois[depois.Length - 1 - sufixo])
        {
            sufixo++;
        }

        int resposta = depois.Length - prefixo - sufixo;

        // SAÍDA
        Console.WriteLine(resposta);
    }
}