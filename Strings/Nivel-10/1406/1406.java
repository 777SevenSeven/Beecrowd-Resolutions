/*
 * Beecrowd | 1406 - Jukebox
 * Categoria: Strings | Nível 10 | Assunto: PD
 * Link: https://judge.beecrowd.com/pt/problems/view/1406
 */

import java.io.*;
import java.util.*;

public class Main {

    static final int INF = 1000000000;

    static int resolver(String[] titulos, String[] artistas) {

        //variaveis
        int n = titulos.length;

        List<String> nomesArtistas = new ArrayList<>();
        Map<String, Integer> indiceArtista = new HashMap<>();

        for (String artista : artistas) {
            if (!indiceArtista.containsKey(artista)) {
                indiceArtista.put(artista, nomesArtistas.size());
                nomesArtistas.add(artista);
            }
        }

        int quantidadeGrupos = nomesArtistas.size();

        int[] grupos = new int[n];

        for (int i = 0; i < n; i++)
            grupos[i] = indiceArtista.get(artistas[i]);

        List<Integer>[] membros = new ArrayList[quantidadeGrupos];

        for (int i = 0; i < quantidadeGrupos; i++)
            membros[i] = new ArrayList<>();

        for (int i = 0; i < n; i++)
            membros[grupos[i]].add(i);

        long mascaraTitulos = (1L << n) - 1L;

        Map<String, Long> ocorrenciasTitulos = new HashMap<>();
        Map<String, Long> ocorrenciasArtistas = new HashMap<>();

        List<String>[] substringsTitulos = new ArrayList[n];
        List<String>[] substringsArtistas = new ArrayList[quantidadeGrupos];

        //entrada

        //desenvolvimento

        // Substrings dos títulos
        for (int i = 0; i < n; i++) {

            Set<String> conjunto = new HashSet<>();

            for (int inicio = 0; inicio < titulos[i].length(); inicio++) {
                for (int fim = inicio + 1; fim <= titulos[i].length(); fim++) {
                    conjunto.add(titulos[i].substring(inicio, fim));
                }
            }

            substringsTitulos[i] = new ArrayList<>(conjunto);

            substringsTitulos[i].sort(
                Comparator.comparingInt(String::length)
            );

            for (String substring : conjunto) {
                ocorrenciasTitulos.merge(
                    substring,
                    1L << i,
                    (a, b) -> a | b
                );
            }
        }

        // Substrings dos artistas
        for (int grupo = 0; grupo < quantidadeGrupos; grupo++) {

            String artista = nomesArtistas.get(grupo);

            Set<String> conjunto = new HashSet<>();

            for (int inicio = 0; inicio < artista.length(); inicio++) {
                for (int fim = inicio + 1; fim <= artista.length(); fim++) {
                    conjunto.add(artista.substring(inicio, fim));
                }
            }

            substringsArtistas[grupo] = new ArrayList<>(conjunto);

            substringsArtistas[grupo].sort(
                Comparator.comparingInt(String::length)
            );

            for (String substring : conjunto) {
                ocorrenciasArtistas.merge(
                    substring,
                    1L << grupo,
                    (a, b) -> a | b
                );
            }
        }

        // Menor título
        class Funcoes {

            int menorTitulo(int i, long artistasAtivos, long artistaExcluido) {

                long bit = 1L << i;
                long outrosTitulos = mascaraTitulos ^ bit;

                artistasAtivos &= ~artistaExcluido;

                for (String substring : substringsTitulos[i]) {

                    if ((ocorrenciasTitulos.get(substring) & outrosTitulos) != 0)
                        continue;

                    long ocorrencias = ocorrenciasArtistas.getOrDefault(
                        substring, 0L
                    );

                    if ((ocorrencias & artistasAtivos) != 0)
                        continue;

                    return substring.length();
                }

                return INF;
            }

            int menorComArtista(int i, long artistasAtivos, int grupo) {

                int melhor = menorTitulo(
                    i,
                    artistasAtivos,
                    1L << grupo
                );

                long outrosTitulos = mascaraTitulos ^ (1L << i);
                long outrosArtistas = artistasAtivos & ~(1L << grupo);

                for (String substring : substringsArtistas[grupo]) {

                    if (substring.length() >= melhor)
                        break;

                    long ocorrenciasT = ocorrenciasTitulos.getOrDefault(
                        substring, 0L
                    );

                    if ((ocorrenciasT & outrosTitulos) != 0)
                        continue;

                    long ocorrenciasA = ocorrenciasArtistas.getOrDefault(
                        substring, 0L
                    );

                    if ((ocorrenciasA & outrosArtistas) != 0)
                        continue;

                    melhor = substring.length();
                    break;
                }

                return melhor;
            }
        }

        Funcoes funcoes = new Funcoes();

        int resposta = INF;

        // Enumera os artistas cujos campos serão mantidos
        long limite = 1L << quantidadeGrupos;

        for (long artistasAtivos = 0; artistasAtivos < limite; artistasAtivos++) {

            int[] custos = new int[n];

            for (int i = 0; i < n; i++)
                custos[i] = funcoes.menorTitulo(i, artistasAtivos, 0L);

            int total = 0;
            boolean valido = true;

            for (int grupo = 0; grupo < quantidadeGrupos; grupo++) {

                List<Integer> musicas = membros[grupo];

                boolean artistaAtivo =
                    (artistasAtivos & (1L << grupo)) != 0;

                if (!artistaAtivo) {

                    for (int i : musicas) {

                        if (custos[i] == INF) {
                            valido = false;
                            break;
                        }

                        total += custos[i];
                    }

                    if (!valido)
                        break;

                    continue;
                }

                List<Integer> impossiveis = new ArrayList<>();

                for (int i : musicas) {
                    if (custos[i] == INF)
                        impossiveis.add(i);
                }

                if (impossiveis.size() > 1) {
                    valido = false;
                    break;
                }

                List<Integer> candidatos = impossiveis.isEmpty()
                    ? musicas
                    : impossiveis;

                int melhorGrupo = INF;

                for (int i : candidatos) {

                    int custoArtista = funcoes.menorComArtista(
                        i,
                        artistasAtivos,
                        grupo
                    );

                    if (custoArtista == INF)
                        continue;

                    int custoOutros = 0;

                    for (int j : musicas) {
                        if (j != i)
                            custoOutros += custos[j];
                    }

                    melhorGrupo = Math.min(
                        melhorGrupo,
                        custoArtista + custoOutros
                    );
                }

                if (melhorGrupo == INF) {
                    valido = false;
                    break;
                }

                total += melhorGrupo;
            }

            if (valido)
                resposta = Math.min(resposta, total);
        }

        //saida
        return resposta;
    }

    public static void main(String[] args) throws IOException {

        //variaveis
        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder entrada = new StringBuilder();
        String linha;

        while ((linha = br.readLine()) != null) {
            entrada.append(linha).append(' ');
        }

        StringTokenizer st = new StringTokenizer(entrada.toString());
        StringBuilder saidas = new StringBuilder();

        //entrada
        while (st.hasMoreTokens()) {

            int n = Integer.parseInt(st.nextToken());

            if (n == 0)
                break;

            String[] titulos = new String[n];
            String[] artistas = new String[n];

            for (int i = 0; i < n; i++) {
                titulos[i] = st.nextToken();
                artistas[i] = st.nextToken();
            }

            //desenvolvimento
            saidas.append(resolver(titulos, artistas)).append('\n');
        }

        //saida
        System.out.print(saidas);
    }
}