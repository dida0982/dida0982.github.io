# dida0982.github.io

Portfólio de Guilherme Barros: IA aplicada e backend em Python. No ar em **https://dida0982.github.io**.

![Topo do portfólio com o buraco negro animado](prints/topo-desktop.webp)

## O que tem na página

- **Topo com um buraco negro animado.** É desenhado em tempo real com WebGL: um shader acompanha a luz de cada pixel curvando em volta do buraco negro, por isso o disco cor de cobre aparece por cima e por baixo da sombra, e a Via Láctea ao fundo fica distorcida pela gravidade.
- **Trajetória como uma constelação.** Uma linha por área (IA, web, jogos, ferramentas) e uma estrela por projeto, posicionada no período dos commits. Clicar numa estrela leva ao projeto.
- **Projetos.** Cada um diz o que faz, qual foi a minha parte e onde está o código, com número de commits tirado do Git.
- **Tecnologias com os logos.** Só entra o que aparece nos repositórios.

![Trajetória como constelação](prints/constelacao.webp)
![Tecnologias com os logos](prints/tecnologias.webp)

<img src="prints/topo-celular.webp" alt="Versão de celular" width="300">

## Leve no celular e acessível

- No celular o shader usa menos passos e resolução menor, e a qualidade baixa sozinha se o aparelho ficar lento.
- A animação para quando o topo sai da tela ou a aba fica em segundo plano.
- Quem ativou "reduzir movimento" no sistema vê uma imagem parada.
- Sem WebGL, aparece um buraco negro feito só com CSS.
- Sem rolagem lateral de 320px a 1440px; botões e links com área de toque de 44px.

## Como usar no dia a dia

É uma página estática, sem build: abra o `index.html` ou rode `python -m http.server` na pasta. Para adicionar um projeto, inclua um item na lista `P` do script; ele aparece sozinho na constelação e na lista de projetos. Dá para reaproveitar o shader do buraco negro (no `<script id="bh-frag">`) como fundo de qualquer outro site.

## Créditos

Logos das tecnologias: [Simple Icons](https://simpleicons.org) (CC0). Fontes: Instrument Serif e Figtree, do Google Fonts.
