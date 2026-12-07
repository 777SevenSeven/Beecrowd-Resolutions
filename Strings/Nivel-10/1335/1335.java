/*
 * Beecrowd | 1335 - Recuperação de Arquivos
 * Categoria: Strings | Nível 10 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1335
 */

import java.util.*;
import java.io.*;

public class Main {

    //variaveis

    static final int ALFABETO = 27;
    static final int SEPARADOR = 26;

    static class SuffixAutomaton {

        ArrayList<int[]> transicoes = new ArrayList<>();
        ArrayList<Integer> comprimento = new ArrayList<>();
        ArrayList<Integer> sufixo = new ArrayList<>();
        ArrayList<Long> ocorrencias = new ArrayList<>();

        int ultimo = 0;

        SuffixAutomaton() {

            transicoes.add(new int[ALFABETO]);

            comprimento.add(0);
            sufixo.add(-1);
            ocorrencias.add(0L);
        }

        // Adiciona um caractere ao Suffix Automaton
        void adicionarCaractere(int caractere) {

            int atual = transicoes.size();

            transicoes.add(new int[ALFABETO]);

            comprimento.add(comprimento.get(ultimo) + 1);
            sufixo.add(0);
            ocorrencias.add(0L);

            int p = ultimo;

            while (p != -1 && transicoes.get(p)[caractere] == 0) {

                transicoes.get(p)[caractere] = atual;

                p = sufixo.get(p);
            }

            if (p == -1) {

                sufixo.set(atual, 0);

            } else {

                int q = transicoes.get(p)[caractere];

                if (comprimento.get(p) + 1 == comprimento.get(q)) {

                    sufixo.set(atual, q);

                } else {

                    int clone = transicoes.size();

                    transicoes.add(transicoes.get(q).clone());

                    comprimento.add(comprimento.get(p) + 1);
                    sufixo.add(sufixo.get(q));
                    ocorrencias.add(0L);

                    while (p != -1 &&
                           transicoes.get(p)[caractere] == q) {

                        transicoes.get(p)[caractere] = clone;

                        p = sufixo.get(p);
                    }

                    sufixo.set(q, clone);
                    sufixo.set(atual, clone);
                }
            }

            ultimo = atual;
        }
    }


    static int resolver(String[] arquivos) {

        //variaveis

        int quantidadeArquivos = arquivos.length;
        int tamanhoTotal = 0;

        SuffixAutomaton sa = new SuffixAutomaton();


        //entrada

        // Os arquivos são recebidos pelo método resolver.


        //desenvolvimento

        // Construção do Suffix Automaton
        for (String arquivo : arquivos) {

            for (int i = 0; i < arquivo.length(); i++) {

                int caractere = arquivo.charAt(i) - 'a';

                sa.adicionarCaractere(caractere);

                tamanhoTotal++;
            }

            sa.adicionarCaractere(SEPARADOR);

            tamanhoTotal++;
        }


        // Identificação dos arquivos que contêm cada substring
        for (int i = 0; i < quantidadeArquivos; i++) {

            long bit = 1L << i;

            int estado = 0;

            for (int j = 0; j < arquivos[i].length(); j++) {

                int caractere = arquivos[i].charAt(j) - 'a';

                estado = sa.transicoes.get(estado)[caractere];

                sa.ocorrencias.set(
                    estado,
                    sa.ocorrencias.get(estado) | bit
                );
            }
        }


        // Ordenação dos estados por comprimento
        int quantidadeNos = sa.transicoes.size();

        int[] contagem = new int[tamanhoTotal + 1];

        for (int estado = 1; estado < quantidadeNos; estado++) {

            contagem[sa.comprimento.get(estado)]++;
        }

        for (int tamanho = 1; tamanho <= tamanhoTotal; tamanho++) {

            contagem[tamanho] += contagem[tamanho - 1];
        }

        int[] ordem = new int[quantidadeNos];

        for (int estado = quantidadeNos - 1; estado >= 1; estado--) {

            int tamanho = sa.comprimento.get(estado);

            contagem[tamanho]--;

            ordem[contagem[tamanho]] = estado;
        }


        // Propagação das máscaras pelos links de sufixo
        for (int i = quantidadeNos - 1; i >= 0; i--) {

            int estado = ordem[i];

            int pai = sa.sufixo.get(estado);

            if (pai != -1) {

                sa.ocorrencias.set(
                    pai,
                    sa.ocorrencias.get(pai) |
                    sa.ocorrencias.get(estado)
                );
            }
        }


        // Contagem de máscaras distintas
        HashSet<Long> mascarasUnicas = new HashSet<>();

        for (int estado = 1; estado < quantidadeNos; estado++) {

            long mascara = sa.ocorrencias.get(estado);

            if (mascara != 0) {

                mascarasUnicas.add(mascara);
            }
        }


        //saida

        return mascarasUnicas.size();
    }


    public static void main(String[] args) throws IOException {

        //variaveis

        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder saida = new StringBuilder();

        //entrada

        String linha;
        ArrayList<String> dados = new ArrayList<>();

        while ((linha = br.readLine()) != null) {

            StringTokenizer st = new StringTokenizer(linha);

            while (st.hasMoreTokens()) {

                dados.add(st.nextToken());
            }
        }

        int indice = 0;


        //desenvolvimento

        while (indice < dados.size()) {

            int quantidade = Integer.parseInt(
                dados.get(indice++)
            );

            if (quantidade == 0) {
                break;
            }

            String[] arquivos = new String[quantidade];

            for (int i = 0; i < quantidade; i++) {

                arquivos[i] = dados.get(indice++);
            }

            int resultado = resolver(arquivos);

            //saida

            saida.append(resultado).append('\n');
        }


        //saida

        System.out.print(saida);
    }
}