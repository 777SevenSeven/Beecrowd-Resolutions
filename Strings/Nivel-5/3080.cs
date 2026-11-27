/*
 * Beecrowd | 3080 - Proteja os Dados
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3080
 */

using System;
using System.Text;

class Program
{
    // ENTRADA
    static void Main()
    {
        string s = Console.ReadLine();
        int k = int.Parse(Console.ReadLine());

        int n = s.Length;

        if (k > n)
        {
            Console.WriteLine(":)");
            return;
        }

        if (k == 1)
        {
            Console.WriteLine(s);
            return;
        }

        // DESENVOLVIMENTO

        // Constrói o Suffix Array usando ordenação por contagem.
        int[] sa = ConstruirSuffixArray(s);

        // Calcula o LCP entre sufixos consecutivos.
        int[] lcp = ConstruirLCP(s, sa);

        // Encontra o maior comprimento que aparece K vezes.
        int maior = 0;

        int[] deque = new int[n];
        int inicio = 0;
        int fim = 0;

        for (int direita = 1; direita < n; direita++)
        {
            while (inicio < fim &&
                   lcp[deque[fim - 1]] >= lcp[direita])
            {
                fim--;
            }

            deque[fim++] = direita;

            int esquerda = direita - k + 1;

            while (inicio < fim && deque[inicio] < esquerda + 1)
                inicio++;

            if (esquerda >= 0)
            {
                int atual = lcp[deque[inicio]];

                if (atual > maior)
                    maior = atual;
            }
        }

        if (maior == 0)
        {
            Console.WriteLine(":)");
            return;
        }

        // Procura a menor posição original entre os grupos
        // de pelo menos K sufixos com prefixo comum de tamanho maior.
        int melhorInicio = n;

        int grupoInicio = 0;

        for (int i = 1; i <= n; i++)
        {
            if (i < n && lcp[i] >= maior)
                continue;

            int tamanhoGrupo = i - grupoInicio;

            if (tamanhoGrupo >= k)
            {
                for (int j = grupoInicio; j < i; j++)
                {
                    if (sa[j] < melhorInicio)
                        melhorInicio = sa[j];
                }
            }

            grupoInicio = i;
        }

        // SAÍDA
        Console.WriteLine(s.Substring(melhorInicio, maior));
    }

    // Constrói o Suffix Array pelo algoritmo de duplicação
    // de comprimentos e ordenação por contagem.
    static int[] ConstruirSuffixArray(string s)
    {
        int n = s.Length;
        int m = n + 1;

        int[] p = new int[m];
        int[] c = new int[m];
        int[] cnt = new int[Math.Max(m, 128)];

        // Adiciona um sentinela menor que todos os caracteres.
        for (int i = 0; i < n; i++)
            cnt[s[i] + 1]++;

        cnt[0]++;

        for (int i = 1; i < cnt.Length; i++)
            cnt[i] += cnt[i - 1];

        p[--cnt[0]] = n;

        for (int i = n - 1; i >= 0; i--)
            p[--cnt[s[i] + 1]] = i;

        c[p[0]] = 0;
        int classes = 1;

        for (int i = 1; i < m; i++)
        {
            int atual = p[i];
            int anterior = p[i - 1];

            int ca = atual == n ? 0 : s[atual] + 1;
            int cb = anterior == n ? 0 : s[anterior] + 1;

            if (ca != cb)
                classes++;

            c[atual] = classes - 1;
        }

        int[] pn = new int[m];
        int[] cn = new int[m];

        for (int h = 0; (1 << h) < m; h++)
        {
            int deslocamento = 1 << h;

            for (int i = 0; i < m; i++)
            {
                pn[i] = p[i] - deslocamento;

                if (pn[i] < 0)
                    pn[i] += m;
            }

            Array.Clear(cnt, 0, classes);

            for (int i = 0; i < m; i++)
                cnt[c[pn[i]]]++;

            for (int i = 1; i < classes; i++)
                cnt[i] += cnt[i - 1];

            for (int i = m - 1; i >= 0; i--)
            {
                int atual = pn[i];
                int classe = c[atual];

                p[--cnt[classe]] = atual;
            }

            cn[p[0]] = 0;
            int novasClasses = 1;

            for (int i = 1; i < m; i++)
            {
                int atual = p[i];
                int anterior = p[i - 1];

                int atualSegundo = (atual + deslocamento) % m;
                int anteriorSegundo = (anterior + deslocamento) % m;

                if (c[atual] != c[anterior] ||
                    c[atualSegundo] != c[anteriorSegundo])
                {
                    novasClasses++;
                }

                cn[atual] = novasClasses - 1;
            }

            Array.Copy(cn, c, m);
            classes = novasClasses;

            if (classes == m)
                break;
        }

        int[] resultado = new int[n];

        for (int i = 0; i < n; i++)
            resultado[i] = p[i + 1];

        return resultado;
    }

    // Algoritmo de Kasai para calcular o LCP.
    static int[] ConstruirLCP(string s, int[] sa)
    {
        int n = s.Length;

        int[] rank = new int[n];
        int[] lcp = new int[n];

        for (int i = 0; i < n; i++)
            rank[sa[i]] = i;

        int k = 0;

        for (int i = 0; i < n; i++)
        {
            int pos = rank[i];

            if (pos == 0)
                continue;

            int j = sa[pos - 1];

            while (i + k < n &&
                   j + k < n &&
                   s[i + k] == s[j + k])
            {
                k++;
            }

            lcp[pos] = k;

            if (k > 0)
                k--;
        }

        return lcp;
    }
}