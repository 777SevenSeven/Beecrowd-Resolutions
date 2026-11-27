/*
 * Beecrowd | 2023 - A Última Criança Boa
 * Categoria: Strings | Nível 4 | Assunto: string, comparação
 * Link: https://judge.beecrowd.com/pt/problems/view/2023
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string nome;
        string maiorNome = null;

        while ((nome = Console.ReadLine()) != null)
        {
            // DESENVOLVIMENTO
            if (maiorNome == null ||
                string.Compare(
                    nome,
                    maiorNome,
                    StringComparison.OrdinalIgnoreCase
                ) > 0)
            {
                maiorNome = nome;
            }
        }

        // SAÍDA
        Console.WriteLine(maiorNome);
    }
}