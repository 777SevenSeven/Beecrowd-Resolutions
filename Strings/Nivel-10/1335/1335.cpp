/*
 * Beecrowd | 1335 - Recuperação de Arquivos
 * Categoria: Strings | Nível 10 | Assunto: Ad Hoc
 * Link: https://judge.beecrowd.com/pt/problems/view/1335
 */


#include <iostream>
#include <vector>
#include <algorithm>
#include <cstdint>
#include <cstring>

using namespace std;

const int ALFABETO = 27;
const int SEPARADOR = 26;

struct SuffixAutomaton {

    vector<array<int, ALFABETO>> transicoes;
    vector<int> comprimento;
    vector<int> sufixo;
    vector<uint64_t> ocorrencias;

    int ultimo = 0;

    SuffixAutomaton() {

        transicoes.emplace_back();
        transicoes[0].fill(0);

        comprimento.push_back(0);
        sufixo.push_back(-1);
        ocorrencias.push_back(0);
    }


    // Adiciona um caractere ao Suffix Automaton
    void adicionar_caractere(int caractere) {

        int atual = transicoes.size();

        transicoes.emplace_back();
        transicoes[atual].fill(0);

        comprimento.push_back(comprimento[ultimo] + 1);
        sufixo.push_back(0);
        ocorrencias.push_back(0);

        int p = ultimo;

        while (p != -1 && transicoes[p][caractere] == 0) {

            transicoes[p][caractere] = atual;

            p = sufixo[p];
        }

        if (p == -1) {

            sufixo[atual] = 0;

        } else {

            int q = transicoes[p][caractere];

            if (comprimento[p] + 1 == comprimento[q]) {

                sufixo[atual] = q;

            } else {

                int clone = transicoes.size();

                transicoes.push_back(transicoes[q]);

                comprimento.push_back(comprimento[p] + 1);
                sufixo.push_back(sufixo[q]);
                ocorrencias.push_back(0);

                while (p != -1 &&
                       transicoes[p][caractere] == q) {

                    transicoes[p][caractere] = clone;

                    p = sufixo[p];
                }

                sufixo[q] = clone;
                sufixo[atual] = clone;
            }
        }

        ultimo = atual;
    }
};


// Resolve um conjunto de arquivos
int resolver(const vector<string>& arquivos) {

    int quantidade_arquivos = arquivos.size();

    SuffixAutomaton sa;

    int tamanho_total = 0;


    // Construção do Suffix Automaton
    for (const string& arquivo : arquivos) {

        for (char caractere : arquivo) {

            sa.adicionar_caractere(caractere - 'a');

            tamanho_total++;
        }

        sa.adicionar_caractere(SEPARADOR);

        tamanho_total++;
    }


    // Identificação dos arquivos que contêm cada substring
    for (int i = 0; i < quantidade_arquivos; i++) {

        uint64_t bit = UINT64_C(1) << i;

        int estado = 0;

        for (char caractere : arquivos[i]) {

            estado = sa.transicoes[estado][caractere - 'a'];

            sa.ocorrencias[estado] |= bit;
        }
    }


    // Ordenação dos estados por comprimento
    vector<int> contagem(tamanho_total + 1, 0);

    int quantidade_nos = sa.transicoes.size();

    for (int estado = 1; estado < quantidade_nos; estado++) {

        contagem[sa.comprimento[estado]]++;
    }

    for (int tamanho = 1; tamanho <= tamanho_total; tamanho++) {

        contagem[tamanho] += contagem[tamanho - 1];
    }

    vector<int> ordem(quantidade_nos);

    for (int estado = quantidade_nos - 1; estado >= 1; estado--) {

        int tamanho = sa.comprimento[estado];

        contagem[tamanho]--;

        ordem[contagem[tamanho]] = estado;
    }


    // Propagação das máscaras pelos links de sufixo
    for (int i = quantidade_nos - 1; i >= 0; i--) {

        int estado = ordem[i];

        int pai = sa.sufixo[estado];

        if (pai != -1) {

            sa.ocorrencias[pai] |= sa.ocorrencias[estado];
        }
    }


    // Coleta das máscaras distintas
    vector<uint64_t> mascaras;

    for (int estado = 1; estado < quantidade_nos; estado++) {

        uint64_t mascara = sa.ocorrencias[estado];

        if (mascara != 0) {

            mascaras.push_back(mascara);
        }
    }


    // Ordenação das máscaras
    sort(mascaras.begin(), mascaras.end());


    // Contagem das máscaras únicas
    int resultado = 0;

    for (int i = 0; i < (int)mascaras.size(); i++) {

        if (i == 0 || mascaras[i] != mascaras[i - 1]) {

            resultado++;
        }
    }

    return resultado;
}


// Programa principal
int main() {

    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int quantidade;

    while (cin >> quantidade && quantidade != 0) {

        vector<string> arquivos(quantidade);

        for (int i = 0; i < quantidade; i++) {

            cin >> arquivos[i];
        }

        cout << resolver(arquivos) << '\n';
    }

    return 0;
}
