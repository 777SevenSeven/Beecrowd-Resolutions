/*
 * Beecrowd | 1386 - Códigos Ambíguos
 * Categoria: Strings | Nível 10 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1386
 */

//variaveis

using System;
using System.Collections.Generic;
using System.Text;

class Estado
{
    public string resto;
    public int distancia;

    public Estado(string resto, int distancia)
    {
        this.resto = resto;
        this.distancia = distancia;
    }
}

class Heap
{
    private List<Estado> dados = new List<Estado>();

    public int Count
    {
        get { return dados.Count; }
    }

    public void Inserir(string resto, int distancia)
    {
        Estado novo = new Estado(resto, distancia);

        dados.Add(novo);

        int i = dados.Count - 1;

        while (i > 0)
        {
            int pai = (i - 1) / 2;

            if (dados[pai].distancia <= distancia)
                break;

            dados[i] = dados[pai];
            i = pai;
        }

        dados[i] = novo;
    }

    public Estado Remover()
    {
        Estado resultado = dados[0];

        Estado ultimo = dados[dados.Count - 1];

        dados.RemoveAt(dados.Count - 1);

        int tamanho = dados.Count;
        int i = 0;

        while (2 * i + 1 < tamanho)
        {
            int filho = 2 * i + 1;

            if (
                filho + 1 < tamanho &&
                dados[filho + 1].distancia <
                dados[filho].distancia
            )
            {
                filho++;
            }

            if (ultimo.distancia <= dados[filho].distancia)
                break;

            dados[i] = dados[filho];
            i = filho;
        }

        if (tamanho > 0)
            dados[i] = ultimo;

        return resultado;
    }
}


//entrada

class Program
{
    static bool ComecaCom(string texto, string prefixo)
    {
        return texto.Length >= prefixo.Length &&
               string.Compare(
                   texto, 0,
                   prefixo, 0,
                   prefixo.Length,
                   StringComparison.Ordinal
               ) == 0;
    }


//desenvolvimento

    static int Resolver(string[] palavras)
    {
        //variaveis

        Dictionary<string, int> distancias =
            new Dictionary<string, int>();

        Heap fila = new Heap();

        int n = palavras.Length;

        int INF = int.MaxValue;


        //entrada

        // Inicialização das distâncias
        for (int i = 0; i < n; i++)
        {
            string a = palavras[i];

            for (int j = 0; j < n; j++)
            {
                if (i == j)
                    continue;

                string b = palavras[j];

                if (ComecaCom(b, a))
                {
                    string resto = b.Substring(a.Length);

                    if (resto.Length > 0)
                    {
                        int distancia = a.Length;

                        int anterior;

                        if (
                            !distancias.TryGetValue(resto, out anterior) ||
                            distancia < anterior
                        )
                        {
                            distancias[resto] = distancia;

                            fila.Inserir(resto, distancia);
                        }
                    }
                }
            }
        }


        // Busca pelo menor custo
        int melhor = INF;

        while (fila.Count > 0)
        {
            Estado atual = fila.Remover();

            string resto = atual.resto;
            int distancia = atual.distancia;

            int distanciaAtual;

            if (
                !distancias.TryGetValue(resto, out distanciaAtual) ||
                distancia != distanciaAtual
            )
                continue;

            if (distancia >= melhor)
                break;

            foreach (string palavra in palavras)
            {
                if (resto == palavra)
                {
                    melhor = Math.Min(
                        melhor,
                        distancia + resto.Length
                    );
                }

                else if (ComecaCom(palavra, resto))
                {
                    string novoResto =
                        palavra.Substring(resto.Length);

                    int novaDistancia =
                        distancia + resto.Length;

                    int anterior;

                    if (
                        !distancias.TryGetValue(novoResto, out anterior) ||
                        novaDistancia < anterior
                    )
                    {
                        distancias[novoResto] = novaDistancia;

                        fila.Inserir(
                            novoResto,
                            novaDistancia
                        );
                    }
                }

                else if (ComecaCom(resto, palavra))
                {
                    string novoResto =
                        resto.Substring(palavra.Length);

                    int novaDistancia =
                        distancia + palavra.Length;

                    int anterior;

                    if (
                        !distancias.TryGetValue(novoResto, out anterior) ||
                        novaDistancia < anterior
                    )
                    {
                        distancias[novoResto] = novaDistancia;

                        fila.Inserir(
                            novoResto,
                            novaDistancia
                        );
                    }
                }
            }
        }


        //saida

        return melhor == INF ? -1 : melhor;
    }


    static void Main()
    {
        //variaveis

        string entrada = Console.In.ReadToEnd();

        string[] dados = entrada.Split(
            (char[])null,
            StringSplitOptions.RemoveEmptyEntries
        );

        int indice = 0;

        StringBuilder resultados = new StringBuilder();


        //entrada

        while (indice < dados.Length)
        {
            int n = int.Parse(dados[indice++]);

            if (n == 0)
                break;

            string[] palavras = new string[n];

            for (int i = 0; i < n; i++)
            {
                palavras[i] = dados[indice++];
            }


            //desenvolvimento

            int resultado = Resolver(palavras);

            resultados.AppendLine(resultado.ToString());
        }


        //saida

        Console.Write(resultados.ToString());
    }
}