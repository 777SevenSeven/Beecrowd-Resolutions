/*
 * Beecrowd | 2153 - Sanduicheiche
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2153
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string palavra;

        while ((palavra = Console.ReadLine()) != null)
        {
            // DESENVOLVIMENTO
            int tamanho = palavra.Length;
            int metade = tamanho / 2;

            for (int repeticao = 1; repeticao <= metade; repeticao++)
            {
                string final = palavra.Substring(tamanho - repeticao);
                string anterior = palavra.Substring(
                    tamanho - 2 * repeticao,
                    repeticao
                );

                if (final == anterior)
                {
                    tamanho -= repeticao;
                    break;
                }
            }

            // SAÍDA
            Console.WriteLine(palavra.Substring(0, tamanho));
        }
    }
}