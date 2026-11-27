/*
 * Beecrowd | 3038 - Carta de Natal Criptografada
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3038
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string linha;

        // DESENVOLVIMENTO
        while ((linha = Console.ReadLine()) != null)
        {
            StringBuilder resultado = new StringBuilder();

            foreach (char c in linha)
            {
                switch (c)
                {
                    case '@':
                        resultado.Append('a');
                        break;

                    case '&':
                        resultado.Append('e');
                        break;

                    case '!':
                        resultado.Append('i');
                        break;

                    case '*':
                        resultado.Append('o');
                        break;

                    case '#':
                        resultado.Append('u');
                        break;

                    default:
                        resultado.Append(c);
                        break;
                }
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}