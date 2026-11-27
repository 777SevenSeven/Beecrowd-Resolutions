/*
 * Beecrowd | 3088 - Correção de Texto
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3088
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string linha;

        while ((linha = Console.ReadLine()) != null)
        {
            // DESENVOLVIMENTO
            StringBuilder resultado = new StringBuilder();

            for (int i = 0; i < linha.Length; i++)
            {
                if (linha[i] == ' ' &&
                    i + 1 < linha.Length &&
                    (linha[i + 1] == ',' || linha[i + 1] == '.'))
                {
                    continue;
                }

                resultado.Append(linha[i]);
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}