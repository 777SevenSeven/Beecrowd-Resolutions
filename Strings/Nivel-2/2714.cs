/*
 * Beecrowd | 2714 - Minha Senha Provisória
 * Categoria: Strings | Nível 2
 * Link: https://judge.beecrowd.com/pt/problems/view/2714
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        for (int i = 0; i < n; i++)
        {
            string ra = Console.ReadLine();

            // DESENVOLVIMENTO
            bool valido = true;

            // Verifica tamanho e prefixo
            if (ra.Length != 20 || !ra.StartsWith("RA"))
            {
                valido = false;
            }
            else
            {
                // Verifica se os 18 caracteres são números
                for (int j = 2; j < 20; j++)
                {
                    if (ra[j] < '0' || ra[j] > '9')
                    {
                        valido = false;
                        break;
                    }
                }
            }

            string senha = "";

            if (valido)
            {
                // Encontra o primeiro dígito diferente de zero
                int inicio = 2;

                while (inicio < 20 && ra[inicio] == '0')
                {
                    inicio++;
                }

                // Verifica se existe algum dígito diferente de zero
                if (inicio == 20)
                {
                    valido = false;
                }
                else
                {
                    senha = ra.Substring(inicio);
                }
            }

            // SAÍDA
            if (valido)
                Console.WriteLine(senha);
            else
                Console.WriteLine("INVALID DATA");
        }
    }
}