/*
 * Beecrowd | 2815 - Digitador Gago
 * Categoria: Strings | Nível 2 | Assunto: String, Ad hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/2815
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string linha = Console.ReadLine();

        // DESENVOLVIMENTO
        StringBuilder resultado = new StringBuilder();

        int i = 0;

        while (i < linha.Length)
        {
            // Preserva espaços e outros separadores
            if (char.IsWhiteSpace(linha[i]))
            {
                resultado.Append(linha[i]);
                i++;
            }
            else
            {
                // Identifica o início e o fim da palavra
                int inicio = i;

                while (i < linha.Length && !char.IsWhiteSpace(linha[i]))
                    i++;

                string palavra = linha.Substring(inicio, i - inicio);

                // Verifica se a primeira sílaba foi repetida
                if (palavra.Length >= 4 &&
                    palavra[0] == palavra[2] &&
                    palavra[1] == palavra[3])
                {
                    palavra = palavra.Remove(2, 2);
                }

                resultado.Append(palavra);
            }
        }

        // SAÍDA
        Console.WriteLine(resultado.ToString());
    }
}