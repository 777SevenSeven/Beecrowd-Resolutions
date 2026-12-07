/*
 * Beecrowd | 1335 - Recuperação de Arquivos
 * Categoria: Strings | Nível 10 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1335
 */

using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    const int ALFABETO = 27;
    const int SEPARADOR = 26;

    class SuffixAutomaton
    {
        public List<int[]> transicoes = new List<int[]>();
        public List<int> comprimento = new List<int>();
        public List<int> sufixo = new List<int>();
        public List<ulong> ocorrencias = new List<ulong>();

        public int ultimo = 0;

        public SuffixAutomaton()
        {
            transicoes.Add(new int[ALFABETO]);
            comprimento.Add(0);
            sufixo.Add(-1);
            ocorrencias.Add(0);
        }

        // Adiciona um caractere ao Suffix Automaton
        public void AdicionarCaractere(int caractere)
        {
            int atual = transicoes.Count;

            transicoes.Add(new int[ALFABETO]);
            comprimento.Add(comprimento[ultimo] + 1);
            sufixo.Add(0);
            ocorrencias.Add(0);

            int p = ultimo;

            while (p != -1 && transicoes[p][caractere] == 0)
            {
                transicoes[p][caractere] = atual;
                p = sufixo[p];
            }

            if (p == -1)
            {
                sufixo[atual] = 0;
            }
            else
            {
                int q = transicoes[p][caractere];

                if (comprimento[p] + 1 == comprimento[q])
                {
                    sufixo[atual] = q;
                }
                else
                {
                    int clone = transicoes.Count;

                    transicoes.Add((int[])transicoes[q].Clone());

                    comprimento.Add(comprimento[p] + 1);
                    sufixo.Add(sufixo[q]);
                    ocorrencias.Add(0);

                    while (p != -1 && transicoes[p][caractere] == q)
                    {
                        transicoes[p][caractere] = clone;
                        p = sufixo[p];
                    }

                    sufixo[q] = clone;
                    sufixo[atual] = clone;
                }
            }

            ultimo = atual;
        }
    }

    static int Resolver(string[] arquivos)
    {
        //variaveis

        int quantidadeArquivos = arquivos.Length;
        int tamanhoTotal = 0;

        SuffixAutomaton sa = new SuffixAutomaton();

        //entrada

        // Os arquivos são recebidos pelo método Resolver.

        //desenvolvimento

        // Construção do Suffix Automaton
        foreach (string arquivo in arquivos)
        {
            foreach (char caractere in arquivo)
            {
                sa.AdicionarCaractere(caractere - 'a');
                tamanhoTotal++;
            }

            sa.AdicionarCaractere(SEPARADOR);
            tamanhoTotal++;
        }

        // Identificação dos arquivos que contêm cada substring
        for (int i = 0; i < quantidadeArquivos; i++)
        {
            ulong bit = 1UL << i;

            int estado = 0;

            foreach (char caractere in arquivos[i])
            {
                estado = sa.transicoes[estado][caractere - 'a'];

                sa.ocorrencias[estado] |= bit;
            }
        }

        // Ordenação dos estados por comprimento
        int quantidadeNos = sa.transicoes.Count;

        int[] contagem = new int[tamanhoTotal + 1];

        for (int estado = 1; estado < quantidadeNos; estado++)
        {
            contagem[sa.comprimento[estado]]++;
        }

        for (int tamanho = 1; tamanho <= tamanhoTotal; tamanho++)
        {
            contagem[tamanho] += contagem[tamanho - 1];
        }

        int[] ordem = new int[quantidadeNos];

        for (int estado = quantidadeNos - 1; estado >= 1; estado--)
        {
            int tamanho = sa.comprimento[estado];

            contagem[tamanho]--;

            ordem[contagem[tamanho]] = estado;
        }

        // Propagação das máscaras pelos links de sufixo
        for (int i = quantidadeNos - 1; i >= 0; i--)
        {
            int estado = ordem[i];
            int pai = sa.sufixo[estado];

            if (pai != -1)
            {
                sa.ocorrencias[pai] |= sa.ocorrencias[estado];
            }
        }

        // Coleta das máscaras distintas
        HashSet<ulong> mascarasUnicas = new HashSet<ulong>();

        for (int estado = 1; estado < quantidadeNos; estado++)
        {
            ulong mascara = sa.ocorrencias[estado];

            if (mascara != 0)
            {
                mascarasUnicas.Add(mascara);
            }
        }

        //saida

        return mascarasUnicas.Count;
    }

    static void Main()
    {
        //variaveis

        string entradaCompleta = Console.In.ReadToEnd();

        string[] dados = entradaCompleta.Split(
            (char[])null,
            StringSplitOptions.RemoveEmptyEntries
        );

        int indice = 0;

        //entrada

        //desenvolvimento

        while (indice < dados.Length)
        {
            int quantidade = int.Parse(dados[indice++]);

            if (quantidade == 0)
            {
                break;
            }

            string[] arquivos = new string[quantidade];

            for (int i = 0; i < quantidade; i++)
            {
                arquivos[i] = dados[indice++];
            }

            int resultado = Resolver(arquivos);

            //saida

            Console.WriteLine(resultado);
        }
    }
}