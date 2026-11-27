/*
 * Beecrowd | 2880 - Enigma
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2880
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string mensagem = Console.ReadLine();
        string crib = Console.ReadLine();

        // DESENVOLVIMENTO
        int possibilidades = 0;

        for (int i = 0; i <= mensagem.Length - crib.Length; i++)
        {
            bool valido = true;

            for (int j = 0; j < crib.Length; j++)
            {
                if (mensagem[i + j] == crib[j])
                {
                    valido = false;
                    break;
                }
            }

            if (valido)
                possibilidades++;
        }

        // SAÍDA
        Console.WriteLine(possibilidades);
    }
}