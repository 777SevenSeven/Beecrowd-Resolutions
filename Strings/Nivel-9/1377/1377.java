/*
 * Beecrowd | 1377 - Recuperador de Arquivos
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1377
 */

import java.io.*;
import java.util.*;

public class Main {

    static final int MAX_N = 200005;
    static final int MAX_ESTADOS = 2 * MAX_N;

    static class Estado {
        int tamanho;
        int link;
        int ocorrencias;
        int inicio;

        Estado() {
            inicio = -1;
        }
    }

    static class Aresta {
        int destino;
        int proximo;
        char caractere;

        Aresta(char caractere, int destino, int proximo) {
            this.caractere = caractere;
            this.destino = destino;
            this.proximo = proximo;
        }
    }

    static Estado[] estados = new Estado[MAX_ESTADOS];
    static ArrayList<Aresta> arestas = new ArrayList<>();

    static int totalEstados;

    //variaveis
    static void adicionarAresta(int origem, char c, int destino) {
        int indice = arestas.size();

        arestas.add(new Aresta(
            c,
            destino,
            estados[origem].inicio
        ));

        estados[origem].inicio = indice;
    }

    static int buscarAresta(int origem, char c) {
        int e = estados[origem].inicio;

        while (e != -1) {
            Aresta a = arestas.get(e);

            if (a.caractere == c) {
                return a.destino;
            }

            e = a.proximo;
        }

        return -1;
    }

    static void alterarAresta(int origem, char c, int destino) {
        int e = estados[origem].inicio;

        while (e != -1) {
            Aresta a = arestas.get(e);

            if (a.caractere == c) {
                a.destino = destino;
                return;
            }

            e = a.proximo;
        }
    }

    static void copiarTransicoes(int origem, int destino) {
        int e = estados[origem].inicio;

        while (e != -1) {
            Aresta a = arestas.get(e);

            adicionarAresta(
                destino,
                a.caractere,
                a.destino
            );

            e = a.proximo;
        }
    }

    static long contarSubstrings(String s) {
        int n = s.length();

        totalEstados = 1;
        arestas.clear();

        estados[0] = new Estado();
        estados[0].tamanho = 0;
        estados[0].link = -1;
        estados[0].ocorrencias = 0;

        int ultimo = 0;

        //desenvolvimento
        for (int i = 0; i < n; i++) {
            char c = s.charAt(i);

            int atual = totalEstados++;
            estados[atual] = new Estado();

            estados[atual].tamanho = estados[ultimo].tamanho + 1;
            estados[atual].link = 0;
            estados[atual].ocorrencias = 1;

            int p = ultimo;

            while (p != -1 && buscarAresta(p, c) == -1) {
                adicionarAresta(p, c, atual);
                p = estados[p].link;
            }

            if (p == -1) {
                estados[atual].link = 0;
            } else {
                int q = buscarAresta(p, c);

                if (estados[p].tamanho + 1 == estados[q].tamanho) {
                    estados[atual].link = q;
                } else {
                    int clone = totalEstados++;
                    estados[clone] = new Estado();

                    estados[clone].tamanho = estados[p].tamanho + 1;
                    estados[clone].link = estados[q].link;
                    estados[clone].ocorrencias = 0;

                    copiarTransicoes(q, clone);

                    while (p != -1 && buscarAresta(p, c) == q) {
                        alterarAresta(p, c, clone);
                        p = estados[p].link;
                    }

                    estados[q].link = clone;
                    estados[atual].link = clone;
                }
            }

            ultimo = atual;
        }

        // Ordenacao por tamanho
        int[] contagem = new int[n + 1];
        int[] ordem = new int[totalEstados];

        for (int i = 0; i < totalEstados; i++) {
            contagem[estados[i].tamanho]++;
        }

        for (int i = 1; i <= n; i++) {
            contagem[i] += contagem[i - 1];
        }

        for (int i = totalEstados - 1; i >= 0; i--) {
            int tam = estados[i].tamanho;
            ordem[--contagem[tam]] = i;
        }

        // Propagacao das ocorrencias
        for (int i = totalEstados - 1; i >= 0; i--) {
            int v = ordem[i];
            int pai = estados[v].link;

            if (pai != -1) {
                estados[pai].ocorrencias += estados[v].ocorrencias;
            }
        }

        //saida
        long resposta = 0;

        for (int i = 1; i < totalEstados; i++) {
            if (estados[i].ocorrencias >= 2) {
                resposta += estados[i].tamanho
                          - estados[estados[i].link].tamanho;
            }
        }

        return resposta;
    }

    public static void main(String[] args) throws IOException {
        //entrada
        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder saida = new StringBuilder();

        String s;

        while ((s = br.readLine()) != null) {
            if (s.isEmpty() || s.equals("*")) {
                break;
            }

            //saida
            saida.append(contarSubstrings(s)).append('\n');
        }

        System.out.print(saida);
    }
}