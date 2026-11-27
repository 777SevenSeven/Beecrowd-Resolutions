/*
 * Beecrowd | 1629 - DescompactaFACE
 * Categoria: Strings | Nível 3
 * Link: https://judge.beecrowd.com/pt/problems/view/1629
 */

using System;

class Program
{
    static int SomarDigitos(int numero)
    {
        int soma = 0;

        while (numero > 0)
        {
            soma += numero % 10;
            numero /= 10;
        }

        return soma;
    }

    static void Main()
    {
        // ENTRADA
        while (true)
        {
            int n = int.Parse(Console.ReadLine());

            if (n == 0)
                break;

            for (int i = 0; i < n; i++)
            {
                string linha = Console.ReadLine();

                int somaPares = 0;
                int somaImpares = 0;

                // DESENVOLVIMENTO
                for (int j = 0; j < linha.Length; j++)
                {
                    int digito = linha[j] - '0';

                    if (j % 2 == 0)
                    {
                        somaPares += digito;
                    }
                    else
                    {
                        somaImpares += digito;
                    }
                }

                somaPares = SomarDigitos(somaPares);
                somaImpares = SomarDigitos(somaImpares);

                int resultado = somaPares + somaImpares;

                // SAÍDA
                Console.WriteLine(resultado);
            }
        }
    }
}