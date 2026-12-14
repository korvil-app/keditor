#!/usr/bin/env bash
# K-EDITOR em Bash — duracao = soma dos cortes
duracaofinal() { echo $(( $1 + $2 )); }
echo "K-EDITOR: $(duracaofinal 2 3)"
