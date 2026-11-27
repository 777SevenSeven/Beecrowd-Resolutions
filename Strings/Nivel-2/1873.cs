/*
 * Beecrowd | 1873 - Pedra-papel-tesoura-lagarto-Spock
 * Categoria: Strings | Nível 2
 * Link: https://judge.beecrowd.com/pt/problems/view/1873
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string[] entrada = Console.In.ReadToEnd().Split(
            new char[] { ' ', '\n', '\r', '\t' },
            StringSplitOptions.RemoveEmptyEntries
        );

        int c = int.Parse(entrada[0]);
        int indice = 1;

        // DESENVOLVIMENTO
        for (int i = 0; i < c; i++)
        {
            string rajesh = entrada[indice++];
            string sheldon = entrada[indice++];

            string resultado;

            if (rajesh == sheldon)
            {
                resultado = "empate";
            }
            else if (
                (rajesh == "tesoura" && (sheldon == "papel" || sheldon == "lagarto")) ||
                (rajesh == "papel" && (sheldon == "pedra" || sheldon == "spock")) ||
                (rajesh == "pedra" && (sheldon == "lagarto" || sheldon == "tesoura")) ||
                (rajesh == "lagarto" && (sheldon == "spock" || sheldon == "papel")) ||
                (rajesh == "spock" && (sheldon == "tesoura" || sheldon == "pedra"))
            )
            {
                resultado = "rajesh";
            }
            else
            {
                resultado = "sheldon";
            }

            // SAÍDA
            Console.WriteLine(resultado);
        }
    }
}