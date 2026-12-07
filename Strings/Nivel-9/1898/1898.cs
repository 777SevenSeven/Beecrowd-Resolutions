/*
 * Beecrowd | 1898 - Soma de Propina
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1898
 */

using System;
using System.Text;
using System.Globalization;

class Program
{
    //desenvolvimento
    static string Limpar(string texto)
    {
        StringBuilder resultado = new StringBuilder();

        foreach (char c in texto)
        {
            if ((c >= '0' && c <= '9') || c == '.')
                resultado.Append(c);
        }

        return resultado.ToString();
    }

    static long ParaCentavos(string valor)
    {
        string inteiro;
        string decimalPart;

        int ponto = valor.IndexOf('.');

        if (ponto != -1)
        {
            inteiro = valor.Substring(0, ponto);
            decimalPart = valor.Substring(ponto + 1);

            decimalPart = (decimalPart + "00").Substring(0, 2);
        }
        else
        {
            inteiro = valor;
            decimalPart = "00";
        }

        if (inteiro.Length == 0)
            inteiro = "0";

        long reais = long.Parse(inteiro);
        long centavos = long.Parse(decimalPart);

        return reais * 100 + centavos;
    }

    static void Main()
    {
        //entrada
        string primeiro = Console.ReadLine() ?? "";
        string segundo = Console.ReadLine() ?? "";

        //variaveis
        string valor1 = Limpar(primeiro);
        string valor2 = Limpar(segundo);

        StringBuilder cpf = new StringBuilder();
        StringBuilder restante = new StringBuilder();

        int digitosCpf = 0;

        //desenvolvimento
        foreach (char c in valor1)
        {
            if (c >= '0' && c <= '9')
            {
                if (digitosCpf < 11)
                {
                    cpf.Append(c);
                    digitosCpf++;
                }
                else
                {
                    restante.Append(c);
                }
            }
            else
            {
                restante.Append(c);
            }
        }

        valor1 = restante.ToString();

        long total = ParaCentavos(valor1) + ParaCentavos(valor2);

        long reais = total / 100;
        long centavos = total % 100;

        //saida
        Console.WriteLine("cpf " + cpf.ToString());
        Console.WriteLine(reais + "." + centavos.ToString("D2"));
    }
}
