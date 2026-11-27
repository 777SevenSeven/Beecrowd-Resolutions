/*
 * Beecrowd | 2906 - Banco de Dados de Clientes
 * Categoria: Strings | Nível 3 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2906
 */

using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // ENTRADA
        int n = int.Parse(Console.ReadLine());

        HashSet<string> usuarios = new HashSet<string>();

        for (int i = 0; i < n; i++)
        {
            string email = Console.ReadLine();

            string[] partes = email.Split('@');

            string usuario = partes[0];
            string dominio = partes[1];

            // DESENVOLVIMENTO
            int posicaoMais = usuario.IndexOf('+');

            if (posicaoMais != -1)
            {
                usuario = usuario.Substring(0, posicaoMais);
            }

            usuario = usuario.Replace(".", "");

            string emailNormalizado = usuario + "@" + dominio;

            usuarios.Add(emailNormalizado);
        }

        // SAÍDA
        Console.WriteLine(usuarios.Count);
    }
}