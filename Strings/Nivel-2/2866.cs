/*
 * Beecrowd | 2866 - Criptotexto
 * Categoria: Strings | Nível 2 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2866
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        int c = int.Parse(Console.ReadLine());

        for (int i = 0; i < c; i++)
        {
            string mensagem = Console.ReadLine();

            // DESENVOLVIMENTO
            StringBuilder texto = new StringBuilder();

            foreach (char letra in mensagem)
            {
                if (letra >= 'a' && letra <= 'z')
                {
                    texto.Append(letra);
                }
            }

            // Inverte a sequência de letras minúsculas
            texto.Length = texto.Length;
            for (int j = 0; j < texto.Length / 2; j++)
            {
                char temp = texto[j];
                texto[j] = texto[texto.Length - 1 - j];
                texto[texto.Length - 1 - j] = temp;
            }

            // SAÍDA
            Console.WriteLine(texto.ToString());
        }
    }
}