/*
 * Beecrowd | 3275 - Foto de Relógios
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3275
 */

using System;
using System.IO;

class Program
{
    const int CIRCULO = 360000;

    // ENTRADA
    class FastScanner
    {
        private readonly Stream stream = Console.OpenStandardInput();
        private readonly byte[] buffer = new byte[1 << 16];
        private int len, ptr;

        private int Read()
        {
            if (ptr >= len)
            {
                len = stream.Read(buffer, 0, buffer.Length);
                ptr = 0;

                if (len <= 0)
                    return -1;
            }

            return buffer[ptr++];
        }

        public int NextInt()
        {
            int c;
            do
            {
                c = Read();
            } while (c <= 32 && c != -1);

            int numero = 0;

            while (c > 32)
            {
                numero = numero * 10 + c - '0';
                c = Read();
            }

            return numero;
        }
    }

    // DESENVOLVIMENTO
    static int[] CalcularDiferencas(int[] angulos)
    {
        int n = angulos.Length;
        int[] diferencas = new int[n];

        Array.Sort(angulos);

        for (int i = 0; i < n - 1; i++)
        {
            diferencas[i] = angulos[i + 1] - angulos[i];
        }

        diferencas[n - 1] =
            CIRCULO - angulos[n - 1] + angulos[0];

        return diferencas;
    }

    static int[] CalcularPrefixos(int[] padrao)
    {
        int n = padrao.Length;
        int[] pi = new int[n];

        for (int i = 1; i < n; i++)
        {
            int j = pi[i - 1];

            while (j > 0 && padrao[i] != padrao[j])
                j = pi[j - 1];

            if (padrao[i] == padrao[j])
                j++;

            pi[i] = j;
        }

        return pi;
    }

    static bool EncontrarRotacao(int[] padrao, int[] texto)
    {
        int n = padrao.Length;
        int[] pi = CalcularPrefixos(padrao);

        int j = 0;

        // Percorre o texto circularmente.
        for (int i = 0; i < 2 * n - 1; i++)
        {
            int atual = texto[i % n];

            while (j > 0 && atual != padrao[j])
                j = pi[j - 1];

            if (atual == padrao[j])
                j++;

            if (j == n)
                return true;
        }

        return false;
    }

    static void Main()
    {
        FastScanner entrada = new FastScanner();

        int n = entrada.NextInt();

        int[] relogio1 = new int[n];
        int[] relogio2 = new int[n];

        for (int i = 0; i < n; i++)
            relogio1[i] = entrada.NextInt();

        for (int i = 0; i < n; i++)
            relogio2[i] = entrada.NextInt();

        int[] diferencas1 = CalcularDiferencas(relogio1);
        int[] diferencas2 = CalcularDiferencas(relogio2);

        // SAÍDA
        if (EncontrarRotacao(diferencas1, diferencas2))
            Console.WriteLine("possible");
        else
            Console.WriteLine("impossible");
    }
}