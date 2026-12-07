/*
 * Beecrowd | 1406 - Jukebox
 * Categoria: Strings | Nível 10 | Assunto: PD
 * Link: https://judge.beecrowd.com/pt/problems/view/1406
 */

using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    const int INF = 1000000000;

    // Menor substring válida do título
    static int MenorTitulo(
        int i,
        ulong artistasAtivos,
        ulong artistaExcluido,
        ulong mascaraTitulos,
        List<string>[] substringsTitulos,
        Dictionary<string, ulong> ocorrenciasTitulos,
        Dictionary<string, ulong> ocorrenciasArtistas)
    {
        ulong bit = 1UL << i;
        ulong outrosTitulos = mascaraTitulos ^ bit;

        artistasAtivos &= ~artistaExcluido;

        foreach (string substring in substringsTitulos[i])
        {
            if ((ocorrenciasTitulos[substring] & outrosTitulos) != 0)
                continue;

            ulong ocorrencias = 0;
            ocorrenciasArtistas.TryGetValue(substring, out ocorrencias);

            if ((ocorrencias & artistasAtivos) != 0)
                continue;

            return substring.Length;
        }

        return INF;
    }

    // Menor substring válida considerando também o artista
    static int MenorComArtista(
        int i,
        ulong artistasAtivos,
        int grupo,
        ulong mascaraTitulos,
        List<string>[] substringsTitulos,
        List<string>[] substringsArtistas,
        Dictionary<string, ulong> ocorrenciasTitulos,
        Dictionary<string, ulong> ocorrenciasArtistas)
    {
        ulong bit = 1UL << i;

        int melhor = MenorTitulo(
            i,
            artistasAtivos,
            1UL << grupo,
            mascaraTitulos,
            substringsTitulos,
            ocorrenciasTitulos,
            ocorrenciasArtistas
        );

        ulong outrosTitulos = mascaraTitulos ^ bit;
        ulong outrosArtistas = artistasAtivos & ~(1UL << grupo);

        foreach (string substring in substringsArtistas[grupo])
        {
            if (substring.Length >= melhor)
                break;

            ulong ocorrenciasT = 0;
            ocorrenciasTitulos.TryGetValue(substring, out ocorrenciasT);

            if ((ocorrenciasT & outrosTitulos) != 0)
                continue;

            ulong ocorrenciasA = 0;
            ocorrenciasArtistas.TryGetValue(substring, out ocorrenciasA);

            if ((ocorrenciasA & outrosArtistas) != 0)
                continue;

            melhor = substring.Length;
            break;
        }

        return melhor;
    }

    static int Resolver(string[] titulos, string[] artistas)
    {
        //variaveis

        int n = titulos.Length;

        List<string> nomesArtistas = new List<string>();
        Dictionary<string, int> indiceArtista =
            new Dictionary<string, int>();

        int[] grupos = new int[n];
        int quantidadeGrupos;

        List<int>[] membros;

        ulong mascaraTitulos;

        Dictionary<string, ulong> ocorrenciasTitulos =
            new Dictionary<string, ulong>();

        Dictionary<string, ulong> ocorrenciasArtistas =
            new Dictionary<string, ulong>();

        List<string>[] substringsTitulos = new List<string>[n];
        List<string>[] substringsArtistas;

        int resposta = INF;

        //entrada

        for (int i = 0; i < n; i++)
        {
            if (!indiceArtista.ContainsKey(artistas[i]))
            {
                indiceArtista[artistas[i]] = nomesArtistas.Count;
                nomesArtistas.Add(artistas[i]);
            }
        }

        quantidadeGrupos = nomesArtistas.Count;

        for (int i = 0; i < n; i++)
            grupos[i] = indiceArtista[artistas[i]];

        membros = new List<int>[quantidadeGrupos];

        for (int i = 0; i < quantidadeGrupos; i++)
            membros[i] = new List<int>();

        for (int i = 0; i < n; i++)
            membros[grupos[i]].Add(i);

        mascaraTitulos = (1UL << n) - 1UL;

        substringsArtistas = new List<string>[quantidadeGrupos];

        //desenvolvimento

        // Substrings dos títulos
        for (int i = 0; i < n; i++)
        {
            HashSet<string> conjunto = new HashSet<string>();

            for (int inicio = 0; inicio < titulos[i].Length; inicio++)
            {
                for (int fim = inicio + 1; fim <= titulos[i].Length; fim++)
                {
                    conjunto.Add(
                        titulos[i].Substring(inicio, fim - inicio)
                    );
                }
            }

            substringsTitulos[i] = conjunto
                .OrderBy(s => s.Length)
                .ToList();

            foreach (string substring in conjunto)
            {
                ulong bit = 1UL << i;

                if (ocorrenciasTitulos.ContainsKey(substring))
                    ocorrenciasTitulos[substring] |= bit;
                else
                    ocorrenciasTitulos[substring] = bit;
            }
        }

        // Substrings dos artistas
        for (int grupo = 0; grupo < quantidadeGrupos; grupo++)
        {
            string artista = nomesArtistas[grupo];

            HashSet<string> conjunto = new HashSet<string>();

            for (int inicio = 0; inicio < artista.Length; inicio++)
            {
                for (int fim = inicio + 1; fim <= artista.Length; fim++)
                {
                    conjunto.Add(
                        artista.Substring(inicio, fim - inicio)
                    );
                }
            }

            substringsArtistas[grupo] = conjunto
                .OrderBy(s => s.Length)
                .ToList();

            foreach (string substring in conjunto)
            {
                ulong bit = 1UL << grupo;

                if (ocorrenciasArtistas.ContainsKey(substring))
                    ocorrenciasArtistas[substring] |= bit;
                else
                    ocorrenciasArtistas[substring] = bit;
            }
        }

        // Enumera os artistas cujos campos serão mantidos
        ulong limite = 1UL << quantidadeGrupos;

        for (ulong artistasAtivos = 0;
             artistasAtivos < limite;
             artistasAtivos++)
        {
            int[] custos = new int[n];

            for (int i = 0; i < n; i++)
            {
                custos[i] = MenorTitulo(
                    i,
                    artistasAtivos,
                    0,
                    mascaraTitulos,
                    substringsTitulos,
                    ocorrenciasTitulos,
                    ocorrenciasArtistas
                );
            }

            int total = 0;
            bool valido = true;

            for (int grupo = 0; grupo < quantidadeGrupos; grupo++)
            {
                List<int> musicas = membros[grupo];

                bool artistaAtivo =
                    (artistasAtivos & (1UL << grupo)) != 0;

                if (!artistaAtivo)
                {
                    foreach (int i in musicas)
                    {
                        if (custos[i] == INF)
                        {
                            valido = false;
                            break;
                        }

                        total += custos[i];
                    }

                    if (!valido)
                        break;

                    continue;
                }

                List<int> impossiveis = new List<int>();

                foreach (int i in musicas)
                {
                    if (custos[i] == INF)
                        impossiveis.Add(i);
                }

                if (impossiveis.Count > 1)
                {
                    valido = false;
                    break;
                }

                List<int> candidatos = impossiveis.Count > 0
                    ? impossiveis
                    : musicas;

                int melhorGrupo = INF;

                foreach (int i in candidatos)
                {
                    int custoArtista = MenorComArtista(
                        i,
                        artistasAtivos,
                        grupo,
                        mascaraTitulos,
                        substringsTitulos,
                        substringsArtistas,
                        ocorrenciasTitulos,
                        ocorrenciasArtistas
                    );

                    if (custoArtista == INF)
                        continue;

                    int custoOutros = 0;

                    foreach (int j in musicas)
                    {
                        if (j != i)
                            custoOutros += custos[j];
                    }

                    melhorGrupo = Math.Min(
                        melhorGrupo,
                        custoArtista + custoOutros
                    );
                }

                if (melhorGrupo == INF)
                {
                    valido = false;
                    break;
                }

                total += melhorGrupo;
            }

            if (valido)
                resposta = Math.Min(resposta, total);
        }

        //saida
        return resposta;
    }

    static void Main()
    {
        //variaveis

        string[] dados = Console.In.ReadToEnd().Split(
            (char[])null,
            StringSplitOptions.RemoveEmptyEntries
        );

        int posicao = 0;
        List<string> saidas = new List<string>();

        //entrada

        while (posicao < dados.Length)
        {
            int n = int.Parse(dados[posicao++]);

            if (n == 0)
                break;

            string[] titulos = new string[n];
            string[] artistas = new string[n];

            for (int i = 0; i < n; i++)
            {
                titulos[i] = dados[posicao++];
                artistas[i] = dados[posicao++];
            }

            //desenvolvimento

            saidas.Add(Resolver(titulos, artistas).ToString());
        }

        //saida

        Console.WriteLine(string.Join("\n", saidas));
    }
}