/*
 * Beecrowd | 3100 - Os Dígitos da Sorte
 * Categoria: Strings | Nível 5 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3100
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        string n = Console.ReadLine().Trim();

        // DESENVOLVIMENTO
        int quantidadeCinco = 0;
        StringBuilder semCincos = new StringBuilder();

        foreach (char digito in n)
        {
            if (digito == '5')
                quantidadeCinco++;
            else
                semCincos.Append(digito);
        }

        string baseNumero = semCincos.ToString();

        int primeiraPosicaoSete = baseNumero.IndexOf('7');

        if (primeiraPosicaoSete == -1)
            primeiraPosicaoSete = baseNumero.Length;

        StringBuilder resultado = new StringBuilder(n.Length);

        resultado.Append(baseNumero.Substring(0, primeiraPosicaoSete));
        resultado.Append('5', quantidadeCinco);
        resultado.Append(baseNumero.Substring(primeiraPosicaoSete));

        // SAÍDA
        Console.WriteLine(resultado.ToString());
    }
}