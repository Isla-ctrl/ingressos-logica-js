# Compra de Ingressos

Projeto feito durante meus estudos de lógica de programação com JavaScript, focado em manipulação do DOM. O HTML e o CSS não foram desenvolvidos por mim, o objetivo aqui era treinar JavaScript mesmo.

## Sobre o projeto

Uma interface de compra de ingressos com três tipos de setor (pista, superior e inferior). O usuário escolhe o tipo e a quantidade, e o sistema:

- Valida se a quantidade digitada é válida
- Verifica se há ingressos suficientes disponíveis pro setor escolhido
- Atualiza a quantidade de ingressos restantes após a compra

## O que eu aprendi

- Validação de entrada do usuário com `isNaN` e checagem de valores negativos ou zerados
- Uso de `if/else if/else` pra tratar diferentes tipos de ingresso
- Reaproveitamento de lógica: em vez de repetir o código de compra pra cada setor, criei uma função separada (`comprarTipoDeIngresso`) que recebe o tipo e a quantidade como parâmetros
- Uso de template strings pra montar IDs dinamicamente (`qtd-${tipo}`) e acessar o elemento certo no DOM
- Atualização de estado direto no DOM, sem guardar os dados em variáveis separadas

## Tecnologias

- JavaScript (lógica e DOM)
- HTML/CSS (não desenvolvidos por mim, usados como base do exercício)

## Status

Projeto de estudo, finalizado.
