/*
 * Beecrowd | 3159 - Tijolão
 * Categoria: Strings | Nível 2 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3159
 */

using System;
using System.Text;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        for (int i = 0; i < n; i++)
        {
            string mensagem = Console.ReadLine();

            // DESENVOLVIMENTO
            StringBuilder resultado = new StringBuilder();
            char ultimaTecla = '\0';
            bool ultimaEraLetra = false;

            foreach (char caractere in mensagem)
            {
                if (caractere == ' ')
                {
                    resultado.Append('0');
                    ultimaEraLetra = false;
                    continue;
                }

                char letra = char.ToLower(caractere);

                string[] teclas =
                {
                    "abc", "def", "ghi", "jkl",
                    "mno", "pqrs", "tuv", "wxyz"
                };

                char teclaAtual = '\0';
                int quantidade = 0;

                for (int j = 0; j < teclas.Length; j++)
                {
                    int posicao = teclas[j].IndexOf(letra);

                    if (posicao != -1)
                    {
                        teclaAtual = (char)('2' + j);
                        quantidade = posicao + 1;
                        break;
                    }
                }

                bool maiuscula = char.IsUpper(caractere);

                // Evita conflito entre letras na mesma tecla
                if (ultimaEraLetra &&
                    ultimaTecla == teclaAtual &&
                    !maiuscula)
                {
                    resultado.Append('*');
                }

                // Coloca a próxima letra em maiúsculo
                if (maiuscula)
                    resultado.Append('#');

                // Pressionamentos da tecla
                resultado.Append(teclaAtual, quantidade);

                ultimaTecla = teclaAtual;
                ultimaEraLetra = true;
            }

            // SAÍDA
            Console.WriteLine(resultado.ToString());
        }
    }
}