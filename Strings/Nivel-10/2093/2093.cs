/*
 * Beecrowd | 2093 - Fuja para Escapar
 * Categoria: Strings | Nível 10 | Assunto: Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/2093
 */

using System;

class Program
{
    static void Main()
    {
        //variaveis
        string s;
        int n;
        int resposta = 1;

        //entrada
        s = Console.ReadLine();
        n = s.Length;

        //desenvolvimento
        for (int k = 1; k <= n; k++)
        {
            int quantidade = 1 << k;
            int janelas = n - k + 1;

            if (quantidade > janelas)
            {
                resposta = k;
                break;
            }

            int mascara = quantidade - 1;
            bool[] vistos = new bool[quantidade];
            int distintos = 0;
            int valor = 0;

            for (int i = 0; i < n; i++)
            {
                int caractere = s[i] - '0';

                valor = ((valor << 1) | caractere) & mascara;

                if (i >= k - 1 && !vistos[valor])
                {
                    vistos[valor] = true;
                    distintos++;

                    if (distintos == quantidade)
                        break;
                }
            }

            if (distintos < quantidade)
            {
                resposta = k;
                break;
            }
        }

        //saida
        Console.WriteLine(resposta);
    }
}