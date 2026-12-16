/*
 * Beecrowd | 3058 - Supermercado
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/3058
 */

/******************************************************************************
No entanto ela está um pouco confusa para saber qual supermercado tem o menor preço.
O dinheiro na Nlogônia é o Bit, abreviado por B$, mas não é esse o problema.
O problema é que o costume na Nlogônia é informar o preço de uma maneira diferente do que Maria está acostumada.
Os preços são anunciados como “X Bits por Y gramas do produto”.

Por exemplo o preço de um dado produto é anunciado como sendo B$ 24,00 por 250 gramas em um supermercado, B$ 16,00 por 100 gramas em outro supermercado,
B$ 19,00 por 120 gramas em outro supermercado, e assim por diante.

Você pode ajudar Maria?
Dados os preços anunciados pelos supermercados no bairro em que Maria mora,
determine o menor valor que Maria deve gastar para comprar 1 kilograma (1000 gramas) de carne.

Entrada
A primeira linha contém um número inteiro N, o número de supermercados próximos à casa de Maria.
Cada uma das N linhas seguintes indica o preço da carne em um supermercado e contém um número real P e um número inteiro G,
indicando que G gramas de carne custam P Bits.

Saída
Seu programa deve produzir uma única linha, com apenas um número real, o menor preço para comprar 1 kilograma de carne.
O resultado deve ser escrito com exatamente dois dígitos após o ponto decimal.

Restrições

• 1 ≤ N ≤ 100

• 0 < P ≤ 1000.00, representado com dois dígitos após o ponto decimal.

• 1 ≤ G ≤ 1000

Exemplos de Entrada	Exemplos de Saída
3

3.0 100

2.0 100

5.0 100

                        20.00

4

100.00 500

190.00 1000

200.00 900

110.00 550

                        190.00

5

46.50 794

25.72 130

66.00 800

22.45 110

38.99 453

                        58.56

*******************************************************************************/
#include <iostream>
#include <iomanip>
using namespace std;

int main()
{
    //Variaveis
    int casosTeste = 0;
    float menorPreco = 0, custo = 0, grama = 0, resultado = 0;
    
    //Entrada
    cin >> casosTeste;
    
    cin >> custo >> grama;
    
    menorPreco = (custo * 1000.0 / grama);
    
    //Desenvolvimento
    for(int i = 0; i < casosTeste - 1; i++) {
        cin >> custo >> grama;
        
        resultado = (custo * 1000.0 / grama);
        
        if(resultado < menorPreco) {
            menorPreco = resultado;
        }
    }
    
    //Saida
    cout << fixed << setprecision(2) << menorPreco << endl;

    return 0;
}