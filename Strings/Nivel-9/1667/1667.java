/*
 * Beecrowd | 1667 - HTML
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1667
 */

import java.io.*;
import java.util.*;

public class Main {

    public static void main(String[] args) throws IOException {

        //variaveis
        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        StringBuilder saida = new StringBuilder();
        StringBuilder linha = new StringBuilder();

        //entrada
        Scanner sc = new Scanner(System.in);

        //desenvolvimento
        while (sc.hasNext()) {
            String token = sc.next();

            if (token.equals("<br>")) {
                saida.append(linha).append('\n');
                linha.setLength(0);
            }
            else if (token.equals("<hr>")) {
                if (linha.length() > 0) {
                    saida.append(linha).append('\n');
                    linha.setLength(0);
                }

                for (int i = 0; i < 80; i++)
                    saida.append('-');

                saida.append('\n');
            }
            else {
                if (linha.length() == 0) {
                    linha.append(token);
                }
                else if (linha.length() + 1 + token.length() <= 80) {
                    linha.append(' ').append(token);
                }
                else {
                    saida.append(linha).append('\n');
                    linha.setLength(0);
                    linha.append(token);
                }
            }
        }

        if (linha.length() > 0)
            saida.append(linha).append('\n');

        //saida
        System.out.print(saida);

        sc.close();
    }
}