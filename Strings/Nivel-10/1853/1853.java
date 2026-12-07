/*
 * Beecrowd | 1853 - O Jogo da Confiança de Daenerys
 * Categoria: Strings | Nível 10 | Assunto: Aho-Corasick, Grundy Number…
 * Link: https://judge.beecrowd.com/pt/problems/view/1853
 */

import java.io.*;
import java.util.*;

//variaveis
public class Main {

    static class FastScanner {
        private final BufferedReader br;
        private StringTokenizer st;

        FastScanner() {
            br = new BufferedReader(new InputStreamReader(System.in));
        }

        String next() throws IOException {
            while (st == null || !st.hasMoreTokens()) {
                String linha = br.readLine();

                if (linha == null) {
                    return null;
                }

                st = new StringTokenizer(linha);
            }

            return st.nextToken();
        }

        int nextInt() throws IOException {
            return Integer.parseInt(next());
        }
    }

    static class Automato {
        int[][] filhos;
        int[] falha;
        boolean[] proibido;
        int quantidade;
        int capacidade;
        int L;

        Automato(int L) {
            this.L = L;
            capacidade = 16;
            quantidade = 1;

            filhos = new int[capacidade][L];
            falha = new int[capacidade];
            proibido = new boolean[capacidade];

            Arrays.fill(filhos[0], -1);
        }

        void adicionarEstado() {
            if (quantidade == capacidade) {
                capacidade *= 2;

                filhos = Arrays.copyOf(filhos, capacidade);
                falha = Arrays.copyOf(falha, capacidade);
                proibido = Arrays.copyOf(proibido, capacidade);
            }

            int novo = quantidade++;

            filhos[novo] = new int[L];
            Arrays.fill(filhos[novo], -1);
        }
    }

    static String resolver(
        String[] adjetivos,
        String[] strings,
        int[] limites,
        int L
    ) {
        Automato a = new Automato(L);

        // Trie
        for (String palavra : adjetivos) {
            int estado = 0;

            for (int i = 0; i < palavra.length(); i++) {
                int letra = palavra.charAt(i) - 'a';

                if (a.filhos[estado][letra] == -1) {
                    a.filhos[estado][letra] = a.quantidade;
                    a.adicionarEstado();
                }

                estado = a.filhos[estado][letra];
            }

            a.proibido[estado] = true;
        }

        // Aho-Corasick
        ArrayDeque<Integer> fila = new ArrayDeque<>();

        for (int letra = 0; letra < L; letra++) {
            int proximo = a.filhos[0][letra];

            if (proximo == -1) {
                a.filhos[0][letra] = 0;
            } else {
                fila.addLast(proximo);
            }
        }

        while (!fila.isEmpty()) {
            int estado = fila.removeFirst();

            if (a.proibido[a.falha[estado]]) {
                a.proibido[estado] = true;
            }

            for (int letra = 0; letra < L; letra++) {
                int proximo = a.filhos[estado][letra];

                if (proximo == -1) {
                    a.filhos[estado][letra] =
                        a.filhos[a.falha[estado]][letra];
                } else {
                    a.falha[proximo] =
                        a.filhos[a.falha[estado]][letra];

                    fila.addLast(proximo);
                }
            }
        }

        int quantidade = a.quantidade;

        // Grundy por estado do automato e quantidade de letras adicionadas
        int maxF = 0;

        for (int limite : limites) {
            maxF = Math.max(maxF, limite);
        }

        int[][] grundy = new int[quantidade][maxF + 1];

        for (int restantes = 1; restantes <= maxF; restantes++) {
            for (int estado = 0; estado < quantidade; estado++) {
                if (a.proibido[estado]) {
                    continue;
                }

                boolean[] vistos = new boolean[L + 1];

                for (int letra = 0; letra < L; letra++) {
                    int proximo = a.filhos[estado][letra];

                    int valor;

                    if (a.proibido[proximo]) {
                        valor = 0;
                    } else {
                        valor = grundy[proximo][restantes - 1];
                    }

                    if (valor <= L) {
                        vistos[valor] = true;
                    }
                }

                int g = 0;

                while (g <= L && vistos[g]) {
                    g++;
                }

                grundy[estado][restantes] = g;
            }
        }

        // XOR dos Grundy de cada string
        int xorTotal = 0;

        for (int i = 0; i < strings.length; i++) {
            int estado = 0;

            for (int j = 0; j < strings[i].length(); j++) {
                estado = a.filhos[estado][strings[i].charAt(j) - 'a'];
            }

            xorTotal ^= grundy[estado][limites[i]];
        }

        return xorTotal != 0 ? "Tyrion" : "Daenerys";
    }

    //entrada
    public static void main(String[] args) throws IOException {
        FastScanner fs = new FastScanner();
        StringBuilder saida = new StringBuilder();

        //desenvolvimento
        String token;

        while ((token = fs.next()) != null) {
            int D = Integer.parseInt(token);
            int L = fs.nextInt();

            String[] adjetivos = new String[D];

            for (int i = 0; i < D; i++) {
                adjetivos[i] = fs.next();
            }

            int S = fs.nextInt();

            String[] strings = new String[S];
            int[] limites = new int[S];

            for (int i = 0; i < S; i++) {
                strings[i] = fs.next();
                limites[i] = fs.nextInt();
            }

            //saida
            saida.append(
                resolver(adjetivos, strings, limites, L)
            ).append('\n');
        }

        System.out.print(saida);
    }
}