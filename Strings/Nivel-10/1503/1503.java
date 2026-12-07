/*
 * Beecrowd | 1503 - Maior Palíndromo Comum Você Deve Encontrar
 * Categoria: Strings | Nível 10
 * Link: https://judge.beecrowd.com/pt/problems/view/1503
 */

import java.io.*;
import java.util.*;

public class Main {

    //variaveis
    static final long MOD1 = 1000000007L;
    static final long MOD2 = 1000000009L;
    static final long BASE = 911382323L;

    static class FastScanner {
        private final InputStream in;
        private final byte[] buffer = new byte[1 << 16];
        private int ptr = 0, len = 0;

        FastScanner(InputStream in) {
            this.in = in;
        }

        int read() throws IOException {
            if (ptr >= len) {
                len = in.read(buffer);
                ptr = 0;
                if (len <= 0) return -1;
            }
            return buffer[ptr++];
        }

        String next() throws IOException {
            StringBuilder sb = new StringBuilder();
            int c;

            do {
                c = read();
                if (c == -1) return null;
            } while (c <= 32);

            while (c > 32) {
                sb.append((char) c);
                c = read();
            }

            return sb.toString();
        }
    }

    static class Raios {
        int[] d1;
        int[] d2;

        Raios(int[] d1, int[] d2) {
            this.d1 = d1;
            this.d2 = d2;
        }
    }

    static class HashBase {
        int[] h1;
        int[] h2;

        HashBase(String s) {
            int n = s.length();

            h1 = new int[n + 1];
            h2 = new int[n + 1];

            for (int i = 0; i < n; i++) {
                int valor = s.charAt(i) - 96;

                h1[i + 1] = (int) (
                    ((long) h1[i] * BASE + valor) % MOD1
                );

                h2[i + 1] = (int) (
                    ((long) h2[i] * BASE + valor) % MOD2
                );
            }
        }

        long hash(int inicio, int tamanho, long pow1, long pow2) {
            int fim = inicio + tamanho;

            long a = (
                h1[fim] - (long) h1[inicio] * pow1 % MOD1 + MOD1
            ) % MOD1;

            long b = (
                h2[fim] - (long) h2[inicio] * pow2 % MOD2 + MOD2
            ) % MOD2;

            return a * MOD2 + b;
        }
    }

    static class LongSet {
        long[] keys;
        byte[] state;
        int mask;
        int size;

        LongSet(int expected) {
            int cap = 2;

            while (cap < expected * 2L) {
                cap <<= 1;
            }

            keys = new long[cap];
            state = new byte[cap];
            mask = cap - 1;
            size = 0;
        }

        int index(long x) {
            x ^= x >>> 33;
            x *= 0xff51afd7ed558ccdL;
            x ^= x >>> 33;
            x *= 0xc4ceb9fe1a85ec53L;
            x ^= x >>> 33;

            return (int) x & mask;
        }

        boolean contains(long x) {
            int i = index(x);

            while (state[i] != 0) {
                if (state[i] == 1 && keys[i] == x) {
                    return true;
                }

                i = (i + 1) & mask;
            }

            return false;
        }

        void add(long x) {
            int i = index(x);
            int deleted = -1;

            while (state[i] != 0) {
                if (state[i] == 1 && keys[i] == x) {
                    return;
                }

                if (state[i] == 2 && deleted == -1) {
                    deleted = i;
                }

                i = (i + 1) & mask;
            }

            if (deleted != -1) {
                i = deleted;
            }

            keys[i] = x;
            state[i] = 1;
            size++;
        }

        void remove(long x) {
            int i = index(x);

            while (state[i] != 0) {
                if (state[i] == 1 && keys[i] == x) {
                    state[i] = 2;
                    size--;
                    return;
                }

                i = (i + 1) & mask;
            }
        }

        void clear() {
            Arrays.fill(state, (byte) 0);
            size = 0;
        }

        boolean isEmpty() {
            return size == 0;
        }
    }

    //entrada
    static Raios manacher(String s) {
        int n = s.length();

        int[] d1 = new int[n];
        int[] d2 = new int[n];

        int esquerda = 0;
        int direita = -1;

        for (int i = 0; i < n; i++) {
            int k = (i > direita) ? 1 :
                Math.min(d1[esquerda + direita - i],
                         direita - i + 1);

            while (i - k >= 0 && i + k < n &&
                   s.charAt(i - k) == s.charAt(i + k)) {
                k++;
            }

            d1[i] = k;

            if (i + k - 1 > direita) {
                esquerda = i - k + 1;
                direita = i + k - 1;
            }
        }

        esquerda = 0;
        direita = -1;

        for (int i = 0; i < n; i++) {
            int k = (i > direita) ? 0 :
                Math.min(d2[esquerda + direita - i + 1],
                         direita - i + 1);

            while (i - k - 1 >= 0 && i + k < n &&
                   s.charAt(i - k - 1) == s.charAt(i + k)) {
                k++;
            }

            d2[i] = k;

            if (i + k - 1 > direita) {
                esquerda = i - k;
                direita = i + k - 1;
            }
        }

        return new Raios(d1, d2);
    }

    //desenvolvimento
    static boolean existe(
        int L,
        String base,
        Raios raios,
        HashBase hashBase,
        String[] strings,
        long pow1,
        long pow2,
        long pow1Menos1,
        long pow2Menos1,
        LongSet candidatos,
        LongSet encontrados
    ) {
        int m = base.length();

        candidatos.clear();
        encontrados.clear();

        // Encontrar palindromos na string base
        if (L % 2 == 1) {
            int raio = L / 2 + 1;

            for (int inicio = 0; inicio <= m - L; inicio++) {
                int centro = inicio + L / 2;

                if (raios.d1[centro] < raio) {
                    continue;
                }

                long chave = hashBase.hash(
                    inicio, L, pow1, pow2
                );

                candidatos.add(chave);
            }

        } else {
            int raio = L / 2;

            for (int inicio = 0; inicio <= m - L; inicio++) {
                int centro = inicio + raio;

                if (raios.d2[centro] < raio) {
                    continue;
                }

                long chave = hashBase.hash(
                    inicio, L, pow1, pow2
                );

                candidatos.add(chave);
            }
        }

        if (candidatos.isEmpty()) {
            return false;
        }

        // Verificar candidatos nas demais strings
        for (int indice = 1; indice < strings.length; indice++) {
            encontrados.clear();

            String s = strings[indice];
            int tamanho = s.length();

            if (tamanho < L) {
                return false;
            }

            long h1 = 0;
            long h2 = 0;

            // Primeiro hash da janela
            for (int i = 0; i < L; i++) {
                int valor = s.charAt(i) - 96;

                h1 = (h1 * BASE + valor) % MOD1;
                h2 = (h2 * BASE + valor) % MOD2;
            }

            long chave = h1 * MOD2 + h2;

            if (candidatos.contains(chave)) {
                encontrados.add(chave);
            }

            // Deslizamento da janela
            for (int inicio = 1; inicio <= tamanho - L; inicio++) {
                int valorSaida = s.charAt(inicio - 1) - 96;
                int valorEntrada = s.charAt(inicio + L - 1) - 96;

               // Atualização segura do primeiro hash
                long removido1 = (valorSaida * pow1Menos1) % MOD1;
                
                h1 = (h1 - removido1 + MOD1) % MOD1;
                h1 = (h1 * BASE + valorEntrada) % MOD1;
                
                // Atualização segura do segundo hash
                long removido2 = (valorSaida * pow2Menos1) % MOD2;
                
                h2 = (h2 - removido2 + MOD2) % MOD2;
                h2 = (h2 * BASE + valorEntrada) % MOD2;
                
                chave = h1 * MOD2 + h2;

                if (candidatos.contains(chave)) {
                    encontrados.add(chave);

                    if (encontrados.size == candidatos.size) {
                        break;
                    }
                }
            }

            // Interseção dos conjuntos
            for (int i = 0; i < candidatos.keys.length; i++) {
                if (candidatos.state[i] == 1 &&
                    !encontrados.contains(candidatos.keys[i])) {

                    candidatos.remove(candidatos.keys[i]);
                }
            }

            if (candidatos.isEmpty()) {
                return false;
            }
        }

        return true;
    }

    static int resolver(String[] strings) {
        Arrays.sort(
            strings,
            Comparator.comparingInt(String::length)
        );

        String base = strings[0];
        int m = base.length();

        Raios raios = manacher(base);
        HashBase hashBase = new HashBase(base);

        // Potências
        long[] pot1 = new long[m + 1];
        long[] pot2 = new long[m + 1];

        pot1[0] = 1;
        pot2[0] = 1;

        for (int i = 1; i <= m; i++) {
            pot1[i] = pot1[i - 1] * BASE % MOD1;
            pot2[i] = pot2[i - 1] * BASE % MOD2;
        }

        LongSet candidatos = new LongSet(m + 1);
        LongSet encontrados = new LongSet(m + 1);

        // Busca binária para tamanhos ímpares
        int melhorImpar = 0;
        int esquerda = 0;
        int direita = (m - 1) / 2;

        while (esquerda <= direita) {
            int meio = (esquerda + direita) / 2;
            int tamanho = 2 * meio + 1;

            if (existe(
                tamanho, base, raios, hashBase, strings,
                pot1[tamanho], pot2[tamanho],
                pot1[tamanho - 1], pot2[tamanho - 1],
                candidatos, encontrados
            )) {
                melhorImpar = tamanho;
                esquerda = meio + 1;
            } else {
                direita = meio - 1;
            }
        }

        // Busca binária para tamanhos pares
        int melhorPar = 0;
        esquerda = 1;
        direita = m / 2;

        while (esquerda <= direita) {
            int meio = (esquerda + direita) / 2;
            int tamanho = 2 * meio;

            if (existe(
                tamanho, base, raios, hashBase, strings,
                pot1[tamanho], pot2[tamanho],
                pot1[tamanho - 1], pot2[tamanho - 1],
                candidatos, encontrados
            )) {
                melhorPar = tamanho;
                esquerda = meio + 1;
            } else {
                direita = meio - 1;
            }
        }

        return Math.max(melhorImpar, melhorPar);
    }

    //saida
    public static void main(String[] args) throws IOException {
        FastScanner fs = new FastScanner(System.in);
        StringBuilder saida = new StringBuilder();

        String token;

        while ((token = fs.next()) != null) {
            int n = Integer.parseInt(token);

            String[] strings = new String[n];

            for (int i = 0; i < n; i++) {
                strings[i] = fs.next();
            }

            saida.append(resolver(strings)).append('\n');
        }

        System.out.print(saida);
    }
}