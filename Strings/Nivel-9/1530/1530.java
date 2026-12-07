/*
 * Beecrowd | 1530 - Quantas Substrings?
 * Categoria: Strings | Nível 9 | Assunto: Autômato de sufixos
 * Link: https://judge.beecrowd.com/pt/problems/view/1530
 */

import java.io.*;
import java.util.*;

public class Main {

    static class Estado {
        int tamanho;
        int link;
        int inicio;

        Estado() {
            tamanho = 0;
            link = -1;
            inicio = -1;
        }
    }

    static class Aresta {
        int destino;
        int proxima;
        byte caractere;

        Aresta(int destino, int proxima, byte caractere) {
            this.destino = destino;
            this.proxima = proxima;
            this.caractere = caractere;
        }
    }

    static Estado[] estados;
    static ArrayList<Aresta> arestas;

    static int quantidadeEstados;
    static int ultimo;
    static long total;

    //desenvolvimento
    static void inicializar(int tamanho) {
        estados = new Estado[2 * tamanho + 5];

        quantidadeEstados = 1;
        estados[0] = new Estado();

        arestas = new ArrayList<>();

        ultimo = 0;
        total = 0;
    }

    static void adicionarAresta(int estado, byte caractere, int destino) {
        int indice = arestas.size();

        arestas.add(new Aresta(
            destino,
            estados[estado].inicio,
            caractere
        ));

        estados[estado].inicio = indice;
    }

    static int buscarTransicao(int estado, byte caractere) {
        int atual = estados[estado].inicio;

        while (atual != -1) {
            Aresta aresta = arestas.get(atual);

            if (aresta.caractere == caractere)
                return atual;

            atual = aresta.proxima;
        }

        return -1;
    }

    static void adicionar(byte caractere) {
        int atual = quantidadeEstados++;

        estados[atual] = new Estado();
        estados[atual].tamanho = estados[ultimo].tamanho + 1;
        estados[atual].link = 0;

        int p = ultimo;

        while (p != -1) {
            int indice = buscarTransicao(p, caractere);

            if (indice != -1)
                break;

            adicionarAresta(p, caractere, atual);
            p = estados[p].link;
        }

        if (p == -1) {
            estados[atual].link = 0;
        } else {
            int indice = buscarTransicao(p, caractere);
            int q = arestas.get(indice).destino;

            if (estados[p].tamanho + 1 == estados[q].tamanho) {
                estados[atual].link = q;
            } else {
                int clone = quantidadeEstados++;

                estados[clone] = new Estado();
                estados[clone].tamanho = estados[p].tamanho + 1;
                estados[clone].link = estados[q].link;

                // Copia as transicoes do estado q
                int e = estados[q].inicio;

                while (e != -1) {
                    Aresta aresta = arestas.get(e);

                    adicionarAresta(
                        clone,
                        aresta.caractere,
                        aresta.destino
                    );

                    e = aresta.proxima;
                }

                // Redireciona as transicoes para o clone
                while (p != -1) {
                    indice = buscarTransicao(p, caractere);

                    if (indice == -1 || arestas.get(indice).destino != q)
                        break;

                    arestas.get(indice).destino = clone;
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

    //entrada e saida
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder saida = new StringBuilder();
        String linha;

        while ((linha = br.readLine()) != null) {
            byte[] instrucoes = linha.getBytes("UTF-8");

            inicializar(instrucoes.length);

            for (byte caractere : instrucoes) {
                if (caractere == 63) {
                    saida.append(total).append('\n');
                } else {
                    adicionar(caractere);
                }
            }
        }

        System.out.print(saida);
    }
}