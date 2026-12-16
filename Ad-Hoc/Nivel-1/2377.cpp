/*
 * Beecrowd | 2377 - Pedágio
 * Categoria: Ad-Hoc | Nível 1 | Assunto: Matemática
 * Link: https://judge.beecrowd.com/pt/problems/view/2377
 */

/******************************************************************************
Os pedágios são igualmente espaçados ao logo da rodovia;
o começo da estrada não possui um pedágio,
mas o seu final pode estar logo após um pedágio 
(por exemplo, se a distância entre dois pedágios consecutivos for de 37 km e a estrada tiver 111 km,
o motorista deve pagar um pedágio aos 37 km, aos 74 km e aos 111 km, logo antes de terminar a sua viagem).

Dadas as características da rodovia e os custos com gasolina e com pedágios, calcule o custo total da viagem.

Entrada
A entrada consiste de duas linhas.
A primeira linha da entrada contém dois inteiros L e D (1 ≤ L, D ≤ 104), indicando o comprimento da estrada e a distância entre pedágios, respectivamente.
A segunda linha contém dois inteiros K e P (1 ≤ K, P ≤ 104 ), indicando o custo por quilômetro percorrido e o valor de cada pedágio.
O primeiro pedágio está localizado no quilômetro D da estrada (ou seja, a distância do início da estrada para o primeiro pedágio é D quilômetros).

Saída
Seu programa deve imprimir uma única linha contendo um único inteiro, indicando o custo total da viagem.

Exemplos de Entrada	Exemplos de Saída
111 37

1 10

                    141

100 30

3 14

                    342

20 70

9 17
    
                    180

*******************************************************************************/
#include <iostream>
using namespace std;

int main()
{
    //Variaveis
    int comprimentoEstrada = 0, distanciaPedagio = 0, custoPorQuilometro = 0, valorPedagio = 0;
    int chegouNoUltimoPedagio = 0, pedagiosPagos = 0, custoPedagioTotal = 0, custoEstrada = 0, custoTotalViagem = 0;
    
    //Entrada de Dados
    cin >> comprimentoEstrada >> distanciaPedagio;
    cin >> custoPorQuilometro >> valorPedagio;
    
    //Desenvolvimento de Dados
    while(chegouNoUltimoPedagio < comprimentoEstrada) {
        chegouNoUltimoPedagio += distanciaPedagio;
        if(chegouNoUltimoPedagio > comprimentoEstrada) {
            break;
        } else {
             pedagiosPagos++;
        }
    }
    
    custoPedagioTotal = valorPedagio * pedagiosPagos;
    custoEstrada = comprimentoEstrada * custoPorQuilometro;
    
    custoTotalViagem = custoPedagioTotal + custoEstrada;
    
    //Saida de Dados
    cout << custoTotalViagem << endl;

    return 0;
}