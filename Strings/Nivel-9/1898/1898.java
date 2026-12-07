/*
 * Beecrowd | 1898 - Soma de Propina
 * Categoria: Strings | Nível 9 | Assunto: String
 * Link: https://judge.beecrowd.com/pt/problems/view/1898
 */

import java.util.Scanner;

public class Main {

    //desenvolvimento
    static String limpar(String texto) {
        StringBuilder resultado = new StringBuilder();

        for (int i = 0; i < texto.length(); i++) {
            char c = texto.charAt(i);

            if ((c >= '0' && c <= '9') || c == '.') {
                resultado.append(c);
            }
        }

        return resultado.toString();
    }

    static long paraCentavos(String valor) {
        String inteiro;
        String decimal = "00";

        int ponto = valor.indexOf('.');

        if (ponto != -1) {
            inteiro = valor.substring(0, ponto);
            decimal = valor.substring(ponto + 1);

            decimal = (decimal + "00").substring(0, 2);
        } else {
            inteiro = valor;
        }

        if (inteiro.isEmpty()) {
            inteiro = "0";
        }

        long parteInteira = Long.parseLong(inteiro);
        long parteDecimal = Long.parseLong(decimal);

        return parteInteira * 100 + parteDecimal;
    }

    public static void main(String[] args) {
        //entrada
        Scanner sc = new Scanner(System.in);

        String primeiro = sc.nextLine();
        String segundo = sc.nextLine();

        //variaveis
        String valor1 = limpar(primeiro);
        String valor2 = limpar(segundo);

        StringBuilder cpf = new StringBuilder();
        StringBuilder restante = new StringBuilder();

        int digitosCpf = 0;

        //desenvolvimento
        for (int i = 0; i < valor1.length(); i++) {
            char c = valor1.charAt(i);

            if (c >= '0' && c <= '9') {
                if (digitosCpf < 11) {
                    cpf.append(c);
                    digitosCpf++;
                } else {
                    restante.append(c);
                }
            } else {
                restante.append(c);
            }
        }

        valor1 = restante.toString();

        long total = paraCentavos(valor1) + paraCentavos(valor2);

        long reais = total / 100;
        long centavos = total % 100;

        //saida
        System.out.println("cpf " + cpf);
        System.out.printf("%d.%02d%n", reais, centavos);

        sc.close();
    }
}