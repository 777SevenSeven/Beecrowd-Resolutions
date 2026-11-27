/*
 * Beecrowd | 1263 - Aliteração
 * Categoria: Strings | Nível 3 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1263
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string linha;

        while ((linha = Console.ReadLine()) != null)
        {
            string[] palavras = linha.Split(' ');
            int aliteracoes = 0;

            // DESENVOLVIMENTO
            char anterior = '\0';
            bool sequenciaAtiva = false;

            foreach (string palavra in palavras)
            {
                char inicial = char.ToLower(palavra[0]);

                if (inicial == anterior)
                {
                    if (!sequenciaAtiva)
                    {
                        aliteracoes++;
                        sequenciaAtiva = true;
                    }
                }
                else
                {
                    sequenciaAtiva = false;
                }

                anterior = inicial;
            }

            // SAÍDA
            Console.WriteLine(aliteracoes);
        }
    }
}