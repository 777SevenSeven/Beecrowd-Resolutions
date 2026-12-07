/*
 * Beecrowd | 1530 - Quantas Substrings?
 * Categoria: Strings | Nível 9 | Assunto: Autômato de sufixos
 * Link: https://judge.beecrowd.com/pt/problems/view/1530
 */

using System;
using System.Collections.Generic;
using System.Text;

class Program
{
    class Estado
    {
        public Dictionary<byte, int> transicoes = new Dictionary<byte, int>();
        public int tamanho;
        public int link;
    }

    //variaveis
    static List<string> Resolver(byte[] instrucoes)
    {
        List<Estado> estados = new List<Estado>();

        estados.Add(new Estado());
        estados[0].tamanho = 0;
        estados[0].link = -1;

        int ultimo = 0;
        long total = 0;

        List<string> saida = new List<string>();

        //desenvolvimento
        foreach (byte caractere in instrucoes)
        {
            if (caractere == 63)
            {
                saida.Add(total.ToString());
                continue;
            }

            int atual = estados.Count;

            Estado novo = new Estado();
            novo.tamanho = estados[ultimo].tamanho + 1;
            novo.link = 0;

            estados.Add(novo);

            int p = ultimo;

            while (p != -1 && !estados[p].transicoes.ContainsKey(caractere))
            {
                estados[p].transicoes[caractere] = atual;
                p = estados[p].link;
            }

            if (p == -1)
            {
                estados[atual].link = 0;
            }
            else
            {
                int q = estados[p].transicoes[caractere];

                if (estados[p].tamanho + 1 == estados[q].tamanho)
                {
                    estados[atual].link = q;
                }
                else
                {
                    int clone = estados.Count;

                    Estado copia = new Estado();
                    copia.transicoes = new Dictionary<byte, int>(
                        estados[q].transicoes
                    );
                    copia.tamanho = estados[p].tamanho + 1;
                    copia.link = estados[q].link;

                    estados.Add(copia);

                    while (p != -1 &&
                           estados[p].transicoes.ContainsKey(caractere) &&
                           estados[p].transicoes[caractere] == q)
                    {
                        estados[p].transicoes[caractere] = clone;
                        p = estados[p].link;
                    }

                    estados[q].link = clone;
                    estados[atual].link = clone;
                }
            }

            total += estados[atual].tamanho
                   - estados[estados[atual].link].tamanho;

            ultimo = atual;
        }

        return saida;
    }

    static void Main()
    {
        //entrada
        string linha;
        StringBuilder resultado = new StringBuilder();

        //saida
        while ((linha = Console.ReadLine()) != null)
        {
            byte[] instrucoes = Encoding.UTF8.GetBytes(linha);

            List<string> respostas = Resolver(instrucoes);

            foreach (string resposta in respostas)
            {
                resultado.AppendLine(resposta);
            }
        }

        Console.Write(resultado.ToString());
    }
}