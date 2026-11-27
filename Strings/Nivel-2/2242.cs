/*
 * Beecrowd | 2242 - Huaauhahhuahau
 * Categoria: Strings | Nível 2 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/2242
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string risada = Console.ReadLine();

        // DESENVOLVIMENTO
        StringBuilder vogais = new StringBuilder();

        foreach (char letra in risada)
        {
            if ("aeiou".IndexOf(letra) != -1)
            {
                vogais.Append(letra);
            }
        }

        string sequencia = vogais.ToString();

        bool palindromo = true;

        for (int i = 0; i < sequencia.Length / 2; i++)
        {
            if (sequencia[i] != sequencia[sequencia.Length - 1 - i])
            {
                palindromo = false;
                break;
            }
        }

        // SAÍDA
        Console.WriteLine(palindromo ? "S" : "N");
    }
}