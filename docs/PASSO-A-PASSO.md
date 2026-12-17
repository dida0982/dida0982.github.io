# Como esta página foi feita, passo a passo

Feita em 17/12/2026 por Guilherme Barros, que escolheu o tema e os vídeos, com o Claude, que pesquisou, escreveu o código e testou.

## 1. Ponto de partida

O site anterior já tinha tema de espaço, com um buraco negro desenhado por código. O pedido foi refazer o visual usando cinco vídeos gravados da tela, sem perder a informação. A versão antiga continua no histórico, no commit [`c84b731`](https://github.com/dida0982/dida0982.github.io/tree/c84b731):

```bash
git checkout c84b731   # para voltar: git checkout main
```

## 2. Pesquisa

| O que procuramos | O que mudou na página |
| --- | --- |
| [Como montar um portfólio que ajuda a ser contratado](https://scrimba.com/articles/how-to-build-a-web-developer-portfolio-that-gets-you-hired) | Três projetos em destaque, com a minha parte e um resultado. Os outros ficam em uma lista que abre |
| [Boas práticas de vídeo de fundo](https://profiletree.com/background-videos/) | Loops de 8 a 12 segundos, com poucos MB e escurecidos atrás do texto |
| [Desempenho de vídeo, do web.dev](https://web.dev/learn/performance/video-performance) | Foto de capa primeiro, AV1 com MP4 de reserva e carregamento só quando necessário |
| [WCAG 2.2.2, pausar e parar](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) | Botão para pausar os vídeos |
| [Limites do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | Vídeos pequenos: o site tem limite de 1 GB e de cerca de 100 GB de tráfego por mês |
| [Regras da CD PROJEKT RED para conteúdo de fã](https://cdprojektred.com/fan-content/) | Crédito ao jogo e aviso de que a página não é oficial |

Também vimos galerias como o [Awwwards](https://www.awwwards.com/inspiration_search/winner_category_portfolio/) para ter referências de portfólios premiados.

## 3. A ideia

Vistos em sequência, os cinco vídeos contam uma viagem. Cada um ganhou um trecho da página:

1. **Buraco negro:** apresentação. O lado esquerdo do vídeo é escuro, espaço perfeito para o nome.
2. **Túnel de luz:** a frase que resume o trabalho.
3. **Cidade:** os projetos.
4. **Capacete:** quem sou e formação.
5. **Lua e Terra:** contato.

Decisões de visual:

- **Fundo preto puro**, o mesmo preto dos vídeos, para as bordas sumirem.
- **Uma fonte só, a Archivo.** Ela varia de muito larga a muito estreita. Nos títulos fica larga. Quando o nome cai no buraco negro, ele estreita e estica, como a gravidade faria.
- **Cores tiradas dos vídeos:** laranja do disco, ciano do túnel e amarelo da faixa de pedestres.
- **Um efeito marcante só**, a queda. O resto da página é calmo, para o texto ser lido.

## 4. Preparar os vídeos

As gravações somavam 2,2 GB, em 2940 pixels de largura. Primeiro, no Mac, cada uma virou uma cópia em 1920 pixels com a ferramenta que já vem no sistema:

```bash
avconvert --source gravacao.mov --output v1.mov --preset PresetHEVC1920x1080
```

Depois, `scripts/preparar-videos.sh` usou o [FFmpeg](https://ffmpeg.org) para:

1. recortar o melhor trecho de cada vídeo;
2. misturar o último segundo com o primeiro, para a repetição não dar tranco;
3. gerar quatro arquivos: AV1 (`.webm`), H.264 (`.mp4`), celular (`-m.mp4`) e foto (`.webp`).

| Vídeo | Trecho usado | AV1 | Celular |
| --- | --- | --- | --- |
| buraco-negro | 12 s | 1,6 MB | 1,0 MB |
| travessia | 10 s | 3,6 MB | 3,3 MB |
| astronauta | 8 s | 2,7 MB | 2,5 MB |
| cidade | 10 s | 2,5 MB | 1,7 MB |
| lua | 12 s | 2,6 MB | 1,7 MB |

## 5. Organizar o conteúdo

Os textos saíram do HTML e foram para `scripts/dados.mjs`. O comando `node scripts/gerar.mjs` monta a página. Assim, adicionar um projeto é preencher um item, e ele aparece na lista.

Os commits do EconoMIA foram recontados no Git em todas as branches: 176 de 619.

```bash
git log --all --author='Guilherme' --oneline | wc -l
git log --all --oneline | wc -l
```

## 6. A queda no buraco negro

O começo da página tem 3,2 telas de altura, mas o conteúdo fica preso (`position: sticky`) enquanto a pessoa rola. A rolagem vira um número de 0 a 1 que controla:

1. o zoom no vídeo, sempre em direção ao centro da sombra;
2. o círculo por onde o túnel aparece, que primeiro cresce dentro da sombra e depois passa do anel de luz;
3. o nome, que estreita, estica e some;
4. um escurecimento, para o clarão do disco não incomodar a vista.

O movimento usa só `transform` e `opacity`, que a placa de vídeo faz sozinha: o círculo cresce com `scale`, e o conteúdo dentro dele recebe a escala inversa para parecer parado.

Na primeira versão, a rolagem caía para cerca de 30 quadros por segundo em um Mac M4. Desligando uma peça por vez, descobrimos que a causa eram dois vídeos tocando ao mesmo tempo. Agora, quando o túnel abre, o buraco negro congela, e a queda roda a 60.

Como o vídeo é recortado de um jeito em cada tela, a função `medir()` calcula onde a sombra está antes de desenhar.

## 7. Testes e correções

A página foi aberta em 320, 390, 820, 1024, 1440 e 1920 pixels de largura. O que apareceu e foi corrigido:

| Problema | Correção |
| --- | --- |
| O fim do nome sumia no clarão do disco | Nome menor e, em telas altas, abaixo do vídeo |
| A cidade não ficava atrás dos cartões | Ordem errada no CSS: `inset` apagava o `top` |
| O vídeo do túnel baixava junto com o topo | Agora espera a primeira rolagem |
| Com "reduzir movimento", o buraco negro ficava ampliado demais | Altura do vídeo fixada em uma tela |
| Imagem do EconoMIA cortada | Imagem inteira, com a cor do próprio fundo em volta |

Também foram conferidos: página sem JavaScript, botão de pausa, links diretos como `#cosmos` e imagens quebradas.

## 8. A trajetória virou uma rota de planetas

A primeira versão era um gráfico com quatro linhas, uma por área, e pontos nas datas dos commits. Guilherme olhou e disse que não entendeu nada. Ele tinha razão: havia quatro linhas para comparar, meses com espaçamento diferente e muito vazio.

A versão nova tem uma linha só e seis paradas, em ordem. Cada parada é um planeta com a data, o nome do projeto e uma frase sem termo técnico. Os planetas crescem até hoje. No celular, a rota desce na vertical.

Os planetas são gerados por `scripts/planetas.py`, com ruído matemático para as nuvens, crateras e continentes. Por isso não há imagem de outra pessoa nessa parte.

Na mesma revisão, o menu ficou opaco fora do topo, porque os títulos apareciam por trás dele.

## 9. Perfil do GitHub

O [README do perfil](https://github.com/dida0982/dida0982) repete a viagem em quadros: o GitHub não aceita CSS nem JavaScript, então cada seção é uma imagem, algumas animadas. Os textos saem do mesmo `scripts/dados.mjs`. O processo está em [como o perfil foi feito](https://github.com/dida0982/dida0982/blob/main/docs/COMO-FOI-FEITO.md).

## Tarefas comuns

### Adicionar um projeto

Copie um item da lista `P` em `scripts/dados.mjs`, troque os textos, ponha a imagem em `img/` e o caminho em `IMG`, com a descrição em `ALT`. Depois rode `node scripts/gerar.mjs`.

### Mudar as paradas da rota

Edite a lista `ROTA` em `scripts/dados.mjs` e rode `node scripts/gerar.mjs`. O desenho da linha foi feito para seis paradas.

### Trocar os projetos em destaque

Edite a lista `destaques` em `scripts/gerar.mjs`.

### Trocar um vídeo

1. Instale o FFmpeg (no Mac, `brew install ffmpeg`).
2. Ponha os arquivos em uma pasta, com os nomes `v1.mov` a `v5.mov`.
3. Ajuste o início e a duração no fim de `scripts/preparar-videos.sh` e rode `scripts/preparar-videos.sh PASTA`.
4. Se trocar o buraco negro, ajuste `BURACO` em `js/cena.js` com o centro e o raio da sombra.
5. Atualize o `CREDITOS.md`.

### Publicar

```bash
git add -A
git commit -m "Descreva a mudança"
git push
```
