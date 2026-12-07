/*
 * Beecrowd | 1859 - Arqueologia Congelante
 * Categoria: Strings | Nível 10 | Assunto: Sufixos, corte mínimo
 * Link: https://judge.beecrowd.com/pt/problems/view/1859
 */

import java.io.*;
import java.util.*;

public class Main {

    static final long MOD1 = 1000000007L;
    static final long MOD2 = 1000000009L;
    static final long BASE = 911382323L;

    static class Par {
        int u, v;

        Par(int u, int v) {
            this.u = u;
            this.v = v;
        }
    }

    //variaveis
    static long[] hashesCirculares(String s, int k) {
        int n = s.length();

        if (k == 0) {
            return new long[]{0};
        }

        String texto = s + s.substring(0, k - 1);

        long h1 = 0;
        long h2 = 0;

        for (int i = 0; i < k; i++) {
            int c = texto.charAt(i);
            h1 = (h1 * BASE + c) % MOD1;
            h2 = (h2 * BASE + c) % MOD2;
        }

        long pot1 = 1;
        long pot2 = 1;

        for (int i = 1; i < k; i++) {
            pot1 = (pot1 * BASE) % MOD1;
            pot2 = (pot2 * BASE) % MOD2;
        }

        HashSet<Long> resultado = new HashSet<>();
        resultado.add((h1 << 32) | h2);

        //entrada
        for (int i = 1; i < n; i++) {
            int antigo = texto.charAt(i - 1);
            int novo = texto.charAt(i + k - 1);

            long removido1 = (antigo * pot1) % MOD1;
            long removido2 = (antigo * pot2) % MOD2;

            long parcial1 = (h1 - removido1 + MOD1) % MOD1;
            long parcial2 = (h2 - removido2 + MOD2) % MOD2;

            h1 = (parcial1 * BASE + novo) % MOD1;
            h2 = (parcial2 * BASE + novo) % MOD2;

            resultado.add((h1 << 32) | h2);
        }

        long[] hashes = new long[resultado.size()];
        int pos = 0;

        for (long hash : resultado) {
            hashes[pos++] = hash;
        }

        return hashes;
    }

    //desenvolvimento
    static int corteMinimo(long[][] grafo) {
        int n = grafo.length;

        if (n <= 1) {
            return 0;
        }

        ArrayList<Integer> vertices = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            vertices.add(i);
        }

        long melhor = Long.MAX_VALUE;

        while (vertices.size() > 1) {
            boolean[] usados = new boolean[n];
            long[] pesos = new long[n];

            int anterior = -1;

            for (int passo = 0; passo < vertices.size(); passo++) {
                int escolhido = -1;

                for (int v : vertices) {
                    if (!usados[v] &&
                        (escolhido == -1 || pesos[v] > pesos[escolhido])) {
                        escolhido = v;
                    }
                }

                if (passo == vertices.size() - 1) {
                    melhor = Math.min(melhor, pesos[escolhido]);

                    if (melhor == 0) {
                        return 0;
                    }

                    for (int v : vertices) {
                        if (v != escolhido && v != anterior) {
                            grafo[anterior][v] += grafo[escolhido][v];
                            grafo[v][anterior] = grafo[anterior][v];
                        }
                    }

                    vertices.remove(Integer.valueOf(escolhido));
                    break;
                }

                usados[escolhido] = true;
                anterior = escolhido;

                for (int v : vertices) {
                    if (!usados[v]) {
                        pesos[v] += grafo[escolhido][v];
                    }
                }
            }
        }

        return (int) melhor;
    }

    static int resolver(String[] strings, int P) {
        int n = strings.length;

        int[] tamanhos = new int[n];

        for (int i = 0; i < n; i++) {
            tamanhos[i] = strings[i].length();
        }

        if (P == 0) {
            return n - 1;
        }

        int[][] comprimento = new int[n][n];

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                int minimo = Math.min(tamanhos[i], tamanhos[j]);
                comprimento[i][j] = (int) (((long) minimo * P + 99) / 100);
            }
        }

        long[][] grafo = new long[n][n];

        HashMap<Integer, ArrayList<Par>> grupos = new HashMap<>();

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int k = comprimento[i][j];

                grupos.computeIfAbsent(k, x -> new ArrayList<>())
                      .add(new Par(i, j));
            }
        }

        //saida
        for (Map.Entry<Integer, ArrayList<Par>> entrada : grupos.entrySet()) {
            int k = entrada.getKey();
            ArrayList<Par> pares = entrada.getValue();

            if (k == 0) {
                for (Par p : pares) {
                    grafo[p.u][p.v] = 1;
                    grafo[p.v][p.u] = 1;
                }
                continue;
            }

            HashMap<Long, ArrayList<Integer>> proprietarios = new HashMap<>();

            for (int i = 0; i < n; i++) {
                if (tamanhos[i] < k) {
                    continue;
                }

                long[] hashes = hashesCirculares(strings[i], k);

                for (long hash : hashes) {
                    proprietarios.computeIfAbsent(hash, x -> new ArrayList<>())
                                 .add(i);
                }
            }

            for (ArrayList<Integer> indices : proprietarios.values()) {
                if (indices.size() < 2) {
                    continue;
                }

                for (int a = 0; a < indices.size(); a++) {
                    int i = indices.get(a);

                    for (int b = a + 1; b < indices.size(); b++) {
                        int j = indices.get(b);

                        if (i < j) {
                            grafo[i][j] = 1;
                            grafo[j][i] = 1;
                        }
                    }
                }
            }
        }

        return corteMinimo(grafo);
    }

    public static void main(String[] args) throws IOException {
        //entrada
        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder saida = new StringBuilder();

        String linha;

        while ((linha = br.readLine()) != null) {
            linha = linha.trim();

            if (linha.isEmpty()) {
                continue;
            }

            StringTokenizer st = new StringTokenizer(linha);

            int n = Integer.parseInt(st.nextToken());
            int P = Integer.parseInt(st.nextToken());

            String[] strings = new String[n];

            for (int i = 0; i < n; i++) {
                strings[i] = br.readLine().trim();
            }

            saida.append(resolver(strings, P)).append('\n');
        }

        //saida
        System.out.print(saida);
    }
}