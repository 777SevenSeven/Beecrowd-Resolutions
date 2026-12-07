/*
 * Beecrowd | 1667 - HTML
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1667
 */

using System;
using System.Text;

//variaveis
class Program
{
    static void Main()
    {
        //entrada
        string entrada = Console.In.ReadToEnd();
        string[] tokens = entrada.Split(
            (char[])null,
            StringSplitOptions.RemoveEmptyEntries
        );

        //variaveis
        StringBuilder saida = new StringBuilder();
        StringBuilder linha = new StringBuilder();

        //desenvolvimento
        foreach (string token in tokens)
        {
            if (token == "<br>")
            {
                saida.AppendLine(linha.ToString());
                linha.Clear();
            }
            else if (token == "<hr>")
            {
                if (linha.Length > 0)
                {
                    saida.AppendLine(linha.ToString());
                    linha.Clear();
                }

                saida.AppendLine(new string('-', 80));
            }
            else
            {
                if (linha.Length == 0)
                {
                    linha.Append(token);
                }
                else if (linha.Length + 1 + token.Length <= 80)
                {
                    linha.Append(' ').Append(token);
                }
                else
                {
                    saida.AppendLine(linha.ToString());
                    linha.Clear();
                    linha.Append(token);
                }
            }
        }

        if (linha.Length > 0)
            saida.AppendLine(linha.ToString());

        //saida
        Console.Write(saida.ToString());
    }
}