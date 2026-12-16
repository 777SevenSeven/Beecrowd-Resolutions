# Beecrowd | 2314 - Indentador
# Categoria: Strings | Nível 7 | Assunto: Desconhecido
# Link: https://judge.beecrowd.com/pt/problems/view/2314

# ENTRADA
import sys

lines = sys.stdin.read().splitlines()

# DESENVOLVIMENTO
indent = 0
paren = 0
current = ""
output = []
in_string = False
escaped = False

for line in lines:
    if line.strip().startswith("#"):
        output.append(line)
        continue

    for char in line:
        if in_string:
            current += char

            if escaped:
                escaped = False
            elif char == "\\":
                escaped = True
            elif char == '"':
                in_string = False

            continue

        if char == '"':
            in_string = True
            current += char

        elif char == '(':
            paren += 1
            current += char

        elif char == ')':
            paren -= 1
            current += char

        elif char == '{':
            if current.strip():
                output.append("...." * indent + current.strip())

            current = ""
            output.append("...." * indent + "{")
            indent += 1

        elif char == '}':
            if current.strip():
                output.append("...." * indent + current.strip())

            current = ""
            indent -= 1
            output.append("...." * indent + "}")

        elif char == ';' and paren == 0:
            current += char
            output.append("...." * indent + current.strip())
            current = ""

        else:
            current += char

if current.strip():
    output.append("...." * indent + current.strip())

# SAÍDA
sys.stdout.write("\n".join(output) + "\n")