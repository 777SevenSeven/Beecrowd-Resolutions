/*
 * Beecrowd | 2049 - Números de Ahmoc
 * Categoria: Strings | Nível 4 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2049
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        StringBuilder saida = new StringBuilder();
        int instancia = 1;
        string linha;

        while ((linha = Console.ReadLine()) != null)
        {
            int assinatura = int.Parse(linha);

            if (assinatura == 0)
                break;

            string painel = Console.ReadLine();

            // DESENVOLVIMENTO
            bool encontrada = painel.Contains(assinatura.ToString());

            // SAÍDA
            if (instancia > 1)
                saida.AppendLine();

            saida.AppendLine("Instancia " + instancia);
            saida.AppendLine(encontrada ? "verdadeira" : "falsa");

            instancia++;
        }

        Console.Write(saida.ToString());
    }
}