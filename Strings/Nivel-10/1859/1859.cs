/*
 * Beecrowd | 1859 - Arqueologia Congelante
 * Categoria: Strings | Nível 10 | Assunto: Sufixos, corte mínimo
 * Link: https://judge.beecrowd.com/pt/problems/view/1859
 */

using System;
using System.Collections.Generic;
using System.Text;

public class Program
{
    //variaveis
    const long MOD1 = 1000000007;
    const long MOD2 = 1000000009;
    const long BASE = 911382323;

    //desenvolvimento
    static long Potencia(long baseNum, int expoente, long modulo)
    {
        long resultado = 1;

        while (expoente > 0)
        {
            if ((expoente & 1) != 0)
                resultado = (resultado * baseNum) % modulo;

            baseNum = (baseNum * baseNum) % modulo;
            expoente >>= 1;
        }

        return resultado;
    }

    static HashSet<ulong> HashesCirculares(byte[] s, int k)
    {
        int n = s.Length;

        if (k == 0)
            return new HashSet<ulong> { 0 };

        byte[] texto = new byte[n + k - 1];

        Array.Copy(s, texto, n);
        Array.Copy(s, 0, texto, n, k - 1);

        long h1 = 0;
        long h2 = 0;

        for (int i = 0; i < k; i++)
        {
            int c = texto[i];

            h1 = (h1 * BASE + c) % MOD1;
            h2 = (h2 * BASE + c) % MOD2;
        }

        long pot1 = Potencia(BASE, k - 1, MOD1);
        long pot2 = Potencia(BASE, k - 1, MOD2);

        HashSet<ulong> resultado = new HashSet<ulong>();

        resultado.Add(((ulong)h1 << 32) | (ulong)h2);

        for (int i = 1; i < n; i++)
        {
            int antigo = texto[i - 1];
            int novo = texto[i + k - 1];

            long removido1 = ((long)antigo * pot1) % MOD1;
            long removido2 = ((long)antigo * pot2) % MOD2;

            h1 = (h1 - removido1 + MOD1) % MOD1;
            h2 = (h2 - removido2 + MOD2) % MOD2;

            h1 = (h1 * BASE + novo) % MOD1;
            h2 = (h2 * BASE + novo) % MOD2;

            resultado.Add(((ulong)h1 << 32) | (ulong)h2);
        }

        return resultado;
    }

    static int ContarBits(ulong valor)
    {
        int contador = 0;

        while (valor != 0)
        {
            valor &= valor - 1;
            contador++;
        }

        return contador;
    }

    static int CorteMinimo(long[,] grafo)
    {
        int n = grafo.GetLength(0);

        if (n <= 1)
            return 0;

        List<int> vertices = new List<int>();

        for (int i = 0; i < n; i++)
            vertices.Add(i);

        long melhor = long.MaxValue;

        while (vertices.Count > 1)
        {
            bool[] usados = new bool[n];
            long[] pesos = new long[n];
            int anterior = -1;

            for (int passo = 0; passo < vertices.Count; passo++)
            {
                int escolhido = -1;

                foreach (int v in vertices)
                {
                    if (!usados[v] &&
                        (escolhido == -1 || pesos[v] > pesos[escolhido]))
                    {
                        escolhido = v;
                    }
                }

                if (passo == vertices.Count - 1)
                {
                    melhor = Math.Min(melhor, pesos[escolhido]);

                    if (melhor == 0)
                        return 0;

                    foreach (int v in vertices)
                    {
                        if (v != escolhido && v != anterior)
                        {
                            grafo[anterior, v] += grafo[escolhido, v];
                            grafo[v, anterior] = grafo[anterior, v];
                        }
                    }

                    vertices.Remove(escolhido);
                    break;
                }

                usados[escolhido] = true;
                anterior = escolhido;

                foreach (int v in vertices)
                {
                    if (!usados[v])
                        pesos[v] += grafo[escolhido, v];
                }
            }
        }

        return (int)melhor;
    }

    static int Resolver(List<byte[]> strings, int P)
    {
        int n = strings.Count;
        int[] tamanhos = new int[n];

        for (int i = 0; i < n; i++)
            tamanhos[i] = strings[i].Length;

        if (P == 0)
            return n - 1;

        // Calcular comprimento mínimo necessário
        int[,] comprimento = new int[n, n];

        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int minimo = Math.Min(tamanhos[i], tamanhos[j]);

                comprimento[i, j] =
                    (int)(((long)minimo * P + 99) / 100);
            }
        }

        long[,] grafo = new long[n, n];

        // Agrupar pares pelo comprimento necessário
        Dictionary<int, List<Tuple<int, int>>> grupos =
            new Dictionary<int, List<Tuple<int, int>>>();

        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                int k = comprimento[i, j];

                if (!grupos.ContainsKey(k))
                    grupos[k] = new List<Tuple<int, int>>();

                grupos[k].Add(Tuple.Create(i, j));
            }
        }

        // Encontrar pares parentes por hashing circular
        foreach (KeyValuePair<int, List<Tuple<int, int>>> grupo in grupos)
        {
            int k = grupo.Key;
            List<Tuple<int, int>> pares = grupo.Value;

            if (k == 0)
            {
                foreach (Tuple<int, int> par in pares)
                {
                    int i = par.Item1;
                    int j = par.Item2;

                    grafo[i, j] = 1;
                    grafo[j, i] = 1;
                }

                continue;
            }

            // Cada hash guarda uma lista de strings proprietárias
            Dictionary<ulong, List<int>> proprietarios =
                new Dictionary<ulong, List<int>>();

            for (int i = 0; i < n; i++)
            {
                byte[] s = strings[i];

                if (s.Length < k)
                    continue;

                HashSet<ulong> hashes = HashesCirculares(s, k);

                foreach (ulong h in hashes)
                {
                    if (!proprietarios.ContainsKey(h))
                        proprietarios[h] = new List<int>();

                    proprietarios[h].Add(i);
                }
            }

            // Pares que realmente precisam ser verificados
            HashSet<long> paresRelevantes = new HashSet<long>();

            foreach (Tuple<int, int> par in pares)
            {
                long chave = ((long)par.Item1 << 32) | (uint)par.Item2;

                paresRelevantes.Add(chave);
            }

            // Construir as arestas do grafo
            foreach (List<int> indices in proprietarios.Values)
            {
                if (indices.Count < 2)
                    continue;

                for (int a = 0; a < indices.Count; a++)
                {
                    int i = indices[a];

                    for (int b = a + 1; b < indices.Count; b++)
                    {
                        int j = indices[b];

                        long chave = ((long)i << 32) | (uint)j;

                        if (paresRelevantes.Contains(chave))
                        {
                            grafo[i, j] = 1;
                            grafo[j, i] = 1;
                        }
                    }
                }
            }
        }

        return CorteMinimo(grafo);
    }

    //entrada
    public static void Main(string[] args)
    {
        string entrada = Console.In.ReadToEnd();

        string[] dados = entrada.Split(
            new char[] { ' ', '\n', '\r', '\t' },
            StringSplitOptions.RemoveEmptyEntries
        );

        int posicao = 0;
        List<string> saida = new List<string>();

        while (posicao < dados.Length)
        {
            int n = int.Parse(dados[posicao++]);
            int P = int.Parse(dados[posicao++]);

            List<byte[]> strings = new List<byte[]>();

            for (int i = 0; i < n; i++)
            {
                strings.Add(
                    Encoding.ASCII.GetBytes(dados[posicao++])
                );
            }

            saida.Add(Resolver(strings, P).ToString());
        }

        //saida
        Console.WriteLine(string.Join("\n", saida.ToArray()));
    }
}