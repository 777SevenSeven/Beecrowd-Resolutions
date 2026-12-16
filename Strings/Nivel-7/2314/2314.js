/*
 * Beecrowd | 2314 - Indentador
 * Categoria: Strings | Nível 7 | Assunto: Desconhecido
 * Link: https://judge.beecrowd.com/pt/problems/view/2314
 */

const fs = require("fs");

const lines = fs.readFileSync(0, "utf8").split(/\r?\n/);

let indent = 0;
let paren = 0;
let current = "";
const output = [];

let inString = false;
let escaped = false;

for (const line of lines) {
    if (line.trim().startsWith("#")) {
        output.push(line);
        continue;
    }

    for (const char of line) {
        if (inString) {
            current += char;

            if (escaped) {
                escaped = false;
            } else if (char === "\\") {
                escaped = true;
            } else if (char === '"') {
                inString = false;
            }

            continue;
        }

        if (char === '"') {
            inString = true;
            current += char;

        } else if (char === "(") {
            paren++;
            current += char;

        } else if (char === ")") {
            paren--;
            current += char;

        } else if (char === "{") {
            if (current.trim()) {
                output.push("....".repeat(indent) + current.trim());
            }

            current = "";
            output.push("....".repeat(indent) + "{");
            indent++;

        } else if (char === "}") {
            if (current.trim()) {
                output.push("....".repeat(indent) + current.trim());
            }

            current = "";
            indent--;
            output.push("....".repeat(indent) + "}");

        } else if (char === ";" && paren === 0) {
            current += char;
            output.push("....".repeat(indent) + current.trim());
            current = "";

        } else {
            current += char;
        }
    }
}

if (current.trim()) {
    output.push("....".repeat(indent) + current.trim());
}

process.stdout.write(output.join("\n") + "\n");