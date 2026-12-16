/*
 * Beecrowd | 3083 - Emreh, Liug E As Strings
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3083
 */

using System;

class Program
{
    // DESENVOLVIMENTO: algoritmo Z
    static int[] ZFunction(string s)
    {
        int n = s.Length;
        int[] z = new int[n];

        int l = 0, r = 0;

        for (int i = 1; i < n; i++)
        {
            if (i <= r)
                z[i] = Math.Min(r - i + 1, z[i - l]);

            while (i + z[i] < n && s[z[i]] == s[i + z[i]])
                z[i]++;

            if (i + z[i] - 1 > r)
            {
                l = i;
                r = i + z[i] - 1;
            }
        }

        return z;
    }

    static string Inverter(string s)
    {
        char[] caracteres = s.ToCharArray();
        Array.Reverse(caracteres);
        return new string(caracteres);
    }

    static void Main()
    {
        // ENTRADA
        string s = Console.ReadLine();
        string p = Console.ReadLine();

        int n = s.Length;
        int m = p.Length;

        int q = int.Parse(Console.ReadLine());

        // DESENVOLVIMENTO

        if (m > n)
        {
            for (int i = 0; i < q; i++)
            {
                Console.ReadLine();
                Console.WriteLine(0);
            }
            return;
        }

        // Calcula os prefixos comuns entre P e cada sufixo de S.
        string combinado1 = p + "#" + s;
        int[] z1 = ZFunction(combinado1);

        // Calcula os sufixos comuns utilizando as strings invertidas.
        string combinado2 = Inverter(p) + "#" + Inverter(s);
        int[] z2 = ZFunction(combinado2);

        // Quantidade de ocorrências que precisam ser removidas
        // quando uma posição é modificada.
        int[] diferenca = new int[n + 1];

        // Quantidade de novas ocorrências possíveis:
        // posição da string + caractere necessário.
        int[,] novas = new int[n, 26];

        int total = 0;

        // Analisa todas as janelas de tamanho M.
        for (int i = 0; i <= n - m; i++)
        {
            int prefixo = Math.Min(m, z1[m + 1 + i]);

            int indiceReverso = n - i - m;
            int sufixo = Math.Min(m, z2[m + 1 + indiceReverso]);

            int soma = prefixo + sufixo;

            // A janela já corresponde exatamente a P.
            if (soma >= m)
            {
                total++;

                diferenca[i]++;
                diferenca[i + m]--;
            }
            // Existe exatamente um caractere diferente.
            else if (soma == m - 1)
            {
                int posicao = i + prefixo;
                int caractereNecessario = p[prefixo] - 'a';

                novas[posicao, caractereNecessario]++;
            }
        }

        // Calcula quantas ocorrências originais passam por cada posição.
        int[] ocorrenciasNaPosicao = new int[n];

        int acumulado = 0;

        for (int i = 0; i < n; i++)
        {
            acumulado += diferenca[i];
            ocorrenciasNaPosicao[i] = acumulado;
        }

        // SAÍDA
        for (int i = 0; i < q; i++)
        {
            string[] consulta = Console.ReadLine().Split(
                new char[] { ' ', '\t' },
                StringSplitOptions.RemoveEmptyEntries
            );

            int posicao = int.Parse(consulta[0]) - 1;
            char novoCaractere = consulta[1][0];

            int resposta = total;

            // Remove ocorrências que seriam destruídas.
            if (s[posicao] != novoCaractere)
                resposta -= ocorrenciasNaPosicao[posicao];

            // Adiciona ocorrências que seriam criadas.
            resposta += novas[posicao, novoCaractere - 'a'];

            Console.WriteLine(resposta);
        }
    }
}