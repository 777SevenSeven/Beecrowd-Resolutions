/*
 * Beecrowd | 2108 - Contando Caracters
 * Categoria: Strings | Nível 4 | Assunto: Processamento de String
 * Link: https://judge.beecrowd.com/pt/problems/view/2108
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        StringBuilder saida = new StringBuilder();
        string maiorPalavra = "";
        string linha;

        while ((linha = Console.ReadLine()) != null && linha != "0")
        {
            string[] palavras = linha.Split(' ');
            StringBuilder resultado = new StringBuilder();

            // DESENVOLVIMENTO
            for (int i = 0; i < palavras.Length; i++)
            {
                if (i > 0)
                    resultado.Append("-");

                resultado.Append(palavras[i].Length);

                if (palavras[i].Length >= maiorPalavra.Length)
                    maiorPalavra = palavras[i];
            }

            saida.AppendLine(resultado.ToString());
        }

        // SAÍDA
        saida.AppendLine();
        saida.Append("The biggest word: ");
        saida.AppendLine(maiorPalavra);

        Console.Write(saida.ToString());
    }
}