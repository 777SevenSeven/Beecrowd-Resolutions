/*
 * Beecrowd | 1448 - Telefone Sem Fio
 * Categoria: Strings | Nível 9 | Assunto: Contadores
 * Link: https://judge.beecrowd.com/pt/problems/view/1448
 */

const fs = require('fs');

//variaveis
const entrada = fs.readFileSync(0, 'utf8').split(/\r?\n/);

const t = parseInt(entrada[0]);
const saida = [];

let posicao = 1;

//entrada
for (let instancia = 1; instancia <= t; instancia++) {
    const original = entrada[posicao++];
    const time1 = entrada[posicao++];
    const time2 = entrada[posicao++];

    let acertos1 = 0;
    let acertos2 = 0;
    let desempate = 0;

    //desenvolvimento
    for (let i = 0; i < original.length; i++) {
        const certo1 = original[i] === time1[i];
        const certo2 = original[i] === time2[i];

        if (certo1)
            acertos1++;

        if (certo2)
            acertos2++;

        if (desempate === 0 && certo1 !== certo2)
            desempate = certo1 ? 1 : 2;
    }

    let vencedor;

    if (acertos1 > acertos2)
        vencedor = "time 1";
    else if (acertos2 > acertos1)
        vencedor = "time 2";
    else if (desempate === 1)
        vencedor = "time 1";
    else if (desempate === 2)
        vencedor = "time 2";
    else
        vencedor = "empate";

    //saida
    saida.push(`Instancia ${instancia}\n${vencedor}`);
}

//saida
process.stdout.write(saida.join('\n\n') + '\n\n');