/*
 * Beecrowd | 3118 - Bactérias, Suas Loucas!
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3118
 */

using System;
using System.Collections.Generic;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string[] entrada = Console.ReadLine().Split(' ');
        int N = int.Parse(entrada[0]);
        int M = int.Parse(entrada[1]);

        Dictionary<char, Dictionary<int, string>> regras =
            new Dictionary<char, Dictionary<int, string>>();

        for (int i = 0; i < M; i++)
        {
            string[] partes = Console.ReadLine().Split(' ');

            string grupo = partes[0];
            string resultado = partes[1];

            char tipo = grupo[0];
            int quantidade = grupo.Length;

            if (!regras.ContainsKey(tipo))
                regras[tipo] = new Dictionary<int, string>();

            regras[tipo][quantidade] = resultado;
        }

        // DESENVOLVIMENTO
        string bacterias = "A";

        for (int segundo = 0; segundo < N; segundo++)
        {
            StringBuilder proximaGeracao =
                new StringBuilder(bacterias.Length * 2);

            int i = 0;

            while (i < bacterias.Length)
            {
                char tipo = bacterias[i];
                int inicio = i;

                // Identifica o tamanho do grupo.
                while (i < bacterias.Length && bacterias[i] == tipo)
                    i++;

                int quantidade = i - inicio;

                // Aplica a regra correspondente.
                proximaGeracao.Append(regras[tipo][quantidade]);
            }

            bacterias = proximaGeracao.ToString();
        }

        // SAÍDA
        int totalA = 0;
        int totalB = 0;

        foreach (char bacteria in bacterias)
        {
            if (bacteria == 'A')
                totalA++;
            else
                totalB++;
        }

        Console.WriteLine(totalA + " " + totalB);
    }
}