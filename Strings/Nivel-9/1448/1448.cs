/*
 * Beecrowd | 1448 - Telefone Sem Fio
 * Categoria: Strings | Nível 9 | Assunto: Contadores
 * Link: https://judge.beecrowd.com/pt/problems/view/1448
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        //variaveis
        int t = int.Parse(Console.ReadLine());
        StringBuilder saida = new StringBuilder();

        //entrada
        for (int instancia = 1; instancia <= t; instancia++)
        {
            string original = Console.ReadLine();
            string time1 = Console.ReadLine();
            string time2 = Console.ReadLine();

            int acertos1 = 0;
            int acertos2 = 0;
            int desempate = 0;

            //desenvolvimento
            for (int i = 0; i < original.Length; i++)
            {
                bool certo1 = original[i] == time1[i];
                bool certo2 = original[i] == time2[i];

                if (certo1)
                    acertos1++;

                if (certo2)
                    acertos2++;

                if (desempate == 0 && certo1 != certo2)
                    desempate = certo1 ? 1 : 2;
            }

            string vencedor;

            if (acertos1 > acertos2)
                vencedor = "time 1";
            else if (acertos2 > acertos1)
                vencedor = "time 2";
            else if (desempate == 1)
                vencedor = "time 1";
            else if (desempate == 2)
                vencedor = "time 2";
            else
                vencedor = "empate";

            //saida
            saida.Append("Instancia ")
                 .Append(instancia)
                 .Append('\n')
                 .Append(vencedor)
                 .Append("\n\n");
        }

        Console.Write(saida.ToString());
    }
}