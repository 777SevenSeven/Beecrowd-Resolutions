/*
 * Beecrowd | 2093 - Fuja para Escapar
 * Categoria: Strings | Nível 10 | Assunto: Strings
 * Link: https://judge.beecrowd.com/pt/problems/view/2093
 */

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        //variaveis
        Scanner sc = new Scanner(System.in);
        String s;
        int n;
        int resposta = 1;

        //entrada
        s = sc.next();
        n = s.length();

        //desenvolvimento
        for (int k = 1; k <= n; k++) {
            int quantidade = 1 << k;
            int janelas = n - k + 1;

            if (quantidade > janelas) {
                resposta = k;
                break;
            }

            int mascara = quantidade - 1;
            boolean[] vistos = new boolean[quantidade];
            int distintos = 0;
            int valor = 0;

            for (int i = 0; i < n; i++) {
                int caractere = s.charAt(i) - '0';

                valor = ((valor << 1) | caractere) & mascara;

                if (i >= k - 1 && !vistos[valor]) {
                    vistos[valor] = true;
                    distintos++;

                    if (distintos == quantidade)
                        break;
                }
            }

            if (distintos < quantidade) {
                resposta = k;
                break;
            }
        }

        //saida
        System.out.println(resposta);
        sc.close();
    }
}