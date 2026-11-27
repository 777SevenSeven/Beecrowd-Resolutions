/*
 * Beecrowd | 2484 - Abracadabra
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2484
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        StringBuilder saida = new StringBuilder();
        string palavra;

        while ((palavra = Console.ReadLine()) != null)
        {
            // DESENVOLVIMENTO
            for (int i = 0; i < palavra.Length; i++)
            {
                // Espaçamento à esquerda
                saida.Append(' ', i);

                // Letras restantes
                int quantidade = palavra.Length - i;

                for (int j = 0; j < quantidade; j++)
                {
                    if (j > 0)
                        saida.Append(' ');

                    saida.Append(palavra[j]);
                }

                saida.AppendLine();
            }

            // SAÍDA
            saida.AppendLine();
        }

        Console.Write(saida.ToString());
    }
}