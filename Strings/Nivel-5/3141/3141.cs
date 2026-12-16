/*
 * Beecrowd | 3141 - Dúvida Etária
 * Categoria: Strings | Nível 5 | Assunto: Comparação de strings
 * Link: https://judge.beecrowd.com/pt/problems/view/3141
 */

using System;

class Program
{
    static void Main()
    {
        // ENTRADA
        string nome = Console.ReadLine();
        string dataAtual = Console.ReadLine();
        string nascimento = Console.ReadLine();

        string[] atual = dataAtual.Split('/');
        string[] nascimentoPartes = nascimento.Split('/');

        int diaAtual = int.Parse(atual[0]);
        int mesAtual = int.Parse(atual[1]);
        int anoAtual = int.Parse(atual[2]);

        int diaNascimento = int.Parse(nascimentoPartes[0]);
        int mesNascimento = int.Parse(nascimentoPartes[1]);
        int anoNascimento = int.Parse(nascimentoPartes[2]);

        // DESENVOLVIMENTO
        int idade = anoAtual - anoNascimento;

        bool fezAniversario =
            mesAtual > mesNascimento ||
            (mesAtual == mesNascimento && diaAtual >= diaNascimento);

        if (!fezAniversario)
            idade--;

        bool aniversarioHoje =
            diaAtual == diaNascimento &&
            mesAtual == mesNascimento;

        // SAÍDA
        if (aniversarioHoje)
            Console.WriteLine("Feliz aniversario!");

        Console.WriteLine("Voce tem " + idade + " anos " + nome + ".");
    }
}