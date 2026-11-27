/*
 * Beecrowd | 3143 - Fugindo do Celular
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3143
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());
        int totalLinhas = 0;

        string mensagem;

        while ((mensagem = Console.ReadLine()) != null)
        {
            // DESENVOLVIMENTO
            int posicao = 0;
            int tamanho = mensagem.Length;

            while (posicao < tamanho)
            {
                // Uma nova linha será utilizada.
                totalLinhas++;

                // Avança até o limite de caracteres da linha.
                int fim = Math.Min(posicao + n, tamanho);
                posicao = fim;

                // Ignora espaços no início da próxima linha.
                while (posicao < tamanho && mensagem[posicao] == ' ')
                    posicao++;
            }
        }

        // SAÍDA
        Console.WriteLine(totalLinhas);
    }
}