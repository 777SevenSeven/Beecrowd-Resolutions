/*
 * Beecrowd | 3262 - Timebomb
 * Categoria: Strings | Nível 2 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3262
 */

using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // ENTRADA
        string[] linhas = new string[5];

        for (int i = 0; i < 5; i++)
            linhas[i] = Console.ReadLine();

        // DESENVOLVIMENTO
        string[] digitos =
        {
            "***" + "* *" + "* *" + "* *" + "***", // 0
            "  *" + "  *" + "  *" + "  *" + "  *", // 1
            "***" + "  *" + "***" + "*  " + "***", // 2
            "***" + "  *" + "***" + "  *" + "***", // 3
            "* *" + "* *" + "***" + "  *" + "  *", // 4
            "***" + "*  " + "***" + "  *" + "***", // 5
            "***" + "*  " + "***" + "* *" + "***", // 6
            "***" + "  *" + "  *" + "  *" + "  *", // 7
            "***" + "* *" + "***" + "* *" + "***", // 8
            "***" + "* *" + "***" + "  *" + "***"  // 9
        };

        int quantidade = (linhas[0].Length + 1) / 4;
        int resto = 0;
        bool valido = true;

        for (int d = 0; d < quantidade; d++)
        {
            string padrao = "";

            // Monta a representação 5x3 do dígito
            for (int i = 0; i < 5; i++)
                padrao += linhas[i].Substring(d * 4, 3);

            int numero = -1;

            // Procura o dígito correspondente
            for (int i = 0; i < 10; i++)
            {
                if (padrao == digitos[i])
                {
                    numero = i;
                    break;
                }
            }

            // Verifica se o padrão é válido
            if (numero == -1)
            {
                valido = false;
                break;
            }

            // Calcula o resto da divisão por 6
            resto = (resto * 10 + numero) % 6;
        }

        // SAÍDA
        if (valido && resto == 0)
            Console.WriteLine("BEER!!");
        else
            Console.WriteLine("BOOM!!");
    }
}