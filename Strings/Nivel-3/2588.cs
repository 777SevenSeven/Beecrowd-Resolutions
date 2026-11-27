/*
 * Beecrowd | 2588 - Jogo dos Palíndromos
 * Categoria: Strings | Nível 3 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2588
 */

using System;

class Program
{
    static void Main()
    {
        string linha;

        // ENTRADA
        while ((linha = Console.ReadLine()) != null)
        {
            int[] frequencias = new int[26];

            foreach (char letra in linha)
            {
                frequencias[letra - 'a']++;
            }

            // DESENVOLVIMENTO
            int impares = 0;

            foreach (int quantidade in frequencias)
            {
                if (quantidade % 2 != 0)
                {
                    impares++;
                }
            }

            int resposta = Math.Max(0, impares - 1);

            // SAÍDA
            Console.WriteLine(resposta);
        }
    }
}