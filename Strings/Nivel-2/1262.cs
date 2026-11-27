/*
 * Beecrowd | 1262 - Leitura Múltipla
 * Categoria: Strings | Nível 2 | Assunto: String, Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1262
 */

using System;

class Program
{
    static void Main()
    {
        string historico;

        // ENTRADA
        while ((historico = Console.ReadLine()) != null)
        {
            int p = int.Parse(Console.ReadLine());

            // DESENVOLVIMENTO
            int ciclos = 0;
            int leituras = 0;

            foreach (char operacao in historico)
            {
                if (operacao == 'R')
                {
                    leituras++;

                    // Atingiu o limite de leituras simultâneas
                    if (leituras == p)
                    {
                        ciclos++;
                        leituras = 0;
                    }
                }
                else // Operação W
                {
                    // Finaliza o grupo anterior de leituras, se existir
                    if (leituras > 0)
                    {
                        ciclos++;
                        leituras = 0;
                    }

                    // Cada gravação ocupa um ciclo
                    ciclos++;
                }
            }

            // Conta o último grupo de leituras, caso tenha sobrado
            if (leituras > 0)
            {
                ciclos++;
            }

            // SAÍDA
            Console.WriteLine(ciclos);
        }
    }
}