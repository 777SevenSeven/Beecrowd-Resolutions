/*
 * Beecrowd | 1313 - Dicionário Portuñol
 * Categoria: Strings | Nível 9 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1313
 */

import java.io.*;
import java.util.*;

public class Main {

    static class No {
        int[] filho = new int[26];
    }

    static class Estado {
        int no;
        int profundidade;

        Estado(int no, int profundidade) {
            this.no = no;
            this.profundidade = profundidade;
        }
    }

    public static void main(String[] args) throws IOException {

        //variaveis
        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder saida = new StringBuilder();

        //entrada
        String linha;

        while ((linha = br.readLine()) != null) {

            String[] dados = linha.trim().split("\\s+");

            int p = Integer.parseInt(dados[0]);
            int s = Integer.parseInt(dados[1]);

            if (p == 0 && s == 0)
                break;

            //desenvolvimento
            ArrayList<No> triePrefixos = new ArrayList<>();
            ArrayList<No> trieSufixos = new ArrayList<>();

            triePrefixos.add(new No());
            trieSufixos.add(new No());

            long[] inicio = new long[26];

            // Trie de prefixos
            for (int i = 0; i < p; i++) {

                String palavra = br.readLine().trim();
                int no = 0;

                for (int j = 0; j < palavra.length(); j++) {

                    int c = palavra.charAt(j) - 'a';

                    if (triePrefixos.get(no).filho[c] == 0) {

                        triePrefixos.get(no).filho[c] =
                            triePrefixos.size();

                        triePrefixos.add(new No());
                    }

                    no = triePrefixos.get(no).filho[c];
                }
            }

            // Trie de sufixos
            for (int i = 0; i < s; i++) {

                String palavra = br.readLine().trim();
                int no = 0;
                int profundidade = 0;

                for (int j = palavra.length() - 1; j >= 0; j--) {

                    int c = palavra.charAt(j) - 'a';

                    if (trieSufixos.get(no).filho[c] == 0) {

                        trieSufixos.get(no).filho[c] =
                            trieSufixos.size();

                        trieSufixos.add(new No());

                        profundidade++;

                        if (profundidade >= 2)
                            inicio[c]++;
                    }
                    else {

                        no = trieSufixos.get(no).filho[c];
                        profundidade++;
                        continue;
                    }

                    no = trieSufixos.get(no).filho[c];
                }
            }

            long quantidadeSufixos = trieSufixos.size() - 1;
            long resposta = 0;

            // Percurso iterativo da trie de prefixos
            Stack<Estado> pilha = new Stack<>();

            pilha.push(new Estado(0, 0));

            while (!pilha.empty()) {

                Estado atual = pilha.pop();

                int no = atual.no;
                int profundidade = atual.profundidade;

                if (profundidade > 0)
                    resposta += quantidadeSufixos;

                for (int c = 0; c < 26; c++) {

                    int filho = triePrefixos.get(no).filho[c];

                    if (filho != 0) {

                        if (profundidade > 0)
                            resposta -= inicio[c];

                        pilha.push(
                            new Estado(filho, profundidade + 1)
                        );
                    }
                }
            }

            //saida
            saida.append(resposta).append('\n');
        }

        System.out.print(saida);
    }
}