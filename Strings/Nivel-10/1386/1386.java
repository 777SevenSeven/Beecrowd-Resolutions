/*
 * Beecrowd | 1386 - Códigos Ambíguos
 * Categoria: Strings | Nível 10 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/1386
 */

//variaveis

import java.io.*;
import java.util.*;

public class Main {

    static class Estado implements Comparable<Estado> {

        int distancia;
        String resto;

        Estado(int distancia, String resto) {
            this.distancia = distancia;
            this.resto = resto;
        }

        @Override
        public int compareTo(Estado outro) {
            return Integer.compare(
                this.distancia,
                outro.distancia
            );
        }
    }


    //entrada

    static int resolver(String[] palavras) {

        //variaveis

        HashMap<String, Integer> distancias =
            new HashMap<>();

        PriorityQueue<Estado> fila =
            new PriorityQueue<>();

        int n = palavras.length;

        final int INF = Integer.MAX_VALUE;


        //desenvolvimento

        // Inicialização das distâncias
        for (int i = 0; i < n; i++) {

            String a = palavras[i];

            for (int j = 0; j < n; j++) {

                if (i == j) {
                    continue;
                }

                String b = palavras[j];

                if (b.startsWith(a)) {

                    String resto = b.substring(a.length());

                    if (!resto.isEmpty()) {

                        int distancia = a.length();

                        if (
                            distancia <
                            distancias.getOrDefault(resto, INF)
                        ) {

                            distancias.put(resto, distancia);

                            fila.add(
                                new Estado(distancia, resto)
                            );
                        }
                    }
                }
            }
        }


        // Busca pelo menor custo
        int melhor = INF;

        while (!fila.isEmpty()) {

            Estado atual = fila.poll();

            int distancia = atual.distancia;
            String resto = atual.resto;

            if (
                distancia !=
                distancias.getOrDefault(resto, INF)
            ) {
                continue;
            }

            if (distancia >= melhor) {
                break;
            }

            for (String palavra : palavras) {

                if (resto.equals(palavra)) {

                    melhor = Math.min(
                        melhor,
                        distancia + resto.length()
                    );
                }

                else if (palavra.startsWith(resto)) {

                    String novoResto =
                        palavra.substring(resto.length());

                    int novaDistancia =
                        distancia + resto.length();

                    if (
                        novaDistancia <
                        distancias.getOrDefault(novoResto, INF)
                    ) {

                        distancias.put(
                            novoResto,
                            novaDistancia
                        );

                        fila.add(
                            new Estado(novaDistancia, novoResto)
                        );
                    }
                }

                else if (resto.startsWith(palavra)) {

                    String novoResto =
                        resto.substring(palavra.length());

                    int novaDistancia =
                        distancia + palavra.length();

                    if (
                        novaDistancia <
                        distancias.getOrDefault(novoResto, INF)
                    ) {

                        distancias.put(
                            novoResto,
                            novaDistancia
                        );

                        fila.add(
                            new Estado(novaDistancia, novoResto)
                        );
                    }
                }
            }
        }


        //saida

        return melhor == INF ? -1 : melhor;
    }


    public static void main(String[] args) throws IOException {

        //variaveis

        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder resultados = new StringBuilder();

        String linha;

        ArrayList<String> dados = new ArrayList<>();


        //entrada

        while ((linha = br.readLine()) != null) {

            StringTokenizer st = new StringTokenizer(linha);

            while (st.hasMoreTokens()) {
                dados.add(st.nextToken());
            }
        }


        //desenvolvimento

        int indice = 0;

        while (indice < dados.size()) {

            int n = Integer.parseInt(dados.get(indice++));

            if (n == 0) {
                break;
            }

            String[] palavras = new String[n];

            for (int i = 0; i < n; i++) {
                palavras[i] = dados.get(indice++);
            }

            int resultado = resolver(palavras);

            resultados.append(resultado).append('\n');
        }


        //saida

        System.out.print(resultados);
    }
}