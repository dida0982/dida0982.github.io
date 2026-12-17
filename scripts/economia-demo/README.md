# Demonstração do EconoMIA

Publicada em **https://dida0982.github.io/economia/**, de graça, no GitHub Pages.

O EconoMIA completo precisa de um servidor com banco de dados e um modelo de linguagem (o da equipe usa uma placa de vídeo). A demonstração dispensa tudo isso: é o mesmo frontend, com as respostas já gravadas.

## O que é real e o que não é

| Parte | Na demonstração |
| --- | --- |
| Telas | As do projeto, com pequenas mudanças de texto e um aviso no alto |
| Respostas de receitas e alimentação | Dadas pelo sistema no teste de 08/12/2026 (`data/avaliacao/ponta-a-ponta/2026-12-08-servidor-gemma3-12b-juiz-deepseek`) |
| Verificação de alegações | Do mesmo teste; a do feijão é a que aparece no vídeo do projeto |
| Recibo | Um recibo de exemplo, com a leitura guardada em `docs/semana-5/evidencias`. **A foto enviada não é lida** |
| Pergunta sem gravação | A tela avisa que é uma demonstração e sugere outras perguntas |

Ficaram de fora duas respostas que o relatório do teste marcou como erradas (`b03` e `p02`), uma que usava só receitas do RecipeNLG (`e01`) e a verificação `v08`, trocada pela do vídeo. Nas respostas com várias fontes, os números `[n]` saíram do texto, porque o relatório guarda as fontes, mas não a qual número cada uma corresponde.

Nada do que a pessoa escreve ou anexa sai do navegador.

## Como refazer

```bash
git clone https://github.com/challenge2-qualidade-vida/challenge2-qualidade-de-vida
cp -r challenge2-qualidade-de-vida/frontend economia-demo && cd economia-demo
git init && git apply ../dida0982.github.io/scripts/economia-demo/mudancas.patch
npm ci && npx vite build
cp -r dist ../dida0982.github.io/economia
```

A versão usada do projeto é a `main` no commit `9d02d06`. O arquivo que faz o papel da API é `src/demonstracao/index.ts`.

## Créditos

EconoMIA: Guilherme Barros, Paulo Vitor Gomes, Isabel Azar, Pedro Lucas Dourado e Mariah Gladys. Challenge 2 da Residência em IA Brasília.
