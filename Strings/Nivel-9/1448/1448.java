/*
 * Beecrowd | 1448 - Telefone Sem Fio
 * Categoria: Strings | Nível 9 | Assunto: Contadores
 * Link: https://judge.beecrowd.com/pt/problems/view/1448
 */

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.IOException;

public class Main {

    public static void main(String[] args) throws IOException {
        //variaveis
        BufferedReader br = new BufferedReader(
            new InputStreamReader(System.in)
        );

        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder saida = new StringBuilder();

        //entrada
        for (int instancia = 1; instancia <= t; instancia++) {
            String original = br.readLine();
            String time1 = br.readLine();
            String time2 = br.readLine();

            int acertos1 = 0;
            int acertos2 = 0;
            int desempate = 0;

            //desenvolvimento
            for (int i = 0; i < original.length(); i++) {
                boolean certo1 = original.charAt(i) == time1.charAt(i);
                boolean certo2 = original.charAt(i) == time2.charAt(i);

                if (certo1)
                    acertos1++;

                if (certo2)
                    acertos2++;

                if (desempate == 0 && certo1 != certo2)
                    desempate = certo1 ? 1 : 2;
            }

            String vencedor;

            if (acertos1 > acertos2)
                vencedor = "time 1";
            else if (acertos2 > acertos1)
                vencedor = "time 2";
            else if (desempate == 1)
                vencedor = "time 1";
            else if (desempate == 2)
                vencedor = "time 2";
            else
                vencedor = "empate";

            //saida
            saida.append("Instancia ")
                 .append(instancia)
                 .append('\n')
                 .append(vencedor)
                 .append("\n\n");
        }

        System.out.print(saida);
    }
}