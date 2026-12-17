# Portfólio de Guilherme Barros

No ar em **https://dida0982.github.io**.

![Topo do site: o nome Guilherme Barros sobre um buraco negro com o disco de luz em movimento](prints/topo.webp)

Rolar a página é fazer uma viagem. Você cai no buraco negro, atravessa um túnel de luz, chega a uma cidade onde ficam os projetos, conhece quem está no capacete e termina na Lua, com a Terra ao fundo e os contatos.

| A queda | A travessia |
| --- | --- |
| ![O túnel de luz aparece por dentro da sombra do buraco negro](prints/queda.webp) | ![Frase: construo sistemas de IA que mostram de onde tiram cada resposta](prints/travessia.webp) |
| **A viagem até aqui** | **Os projetos** |
| ![Seis planetas ligados por uma linha, cada um com a data e o nome de um projeto](prints/trajetoria.webp) | ![Título Projetos sobre uma cidade neon à noite](prints/projetos.webp) |
| **Quem sou** | **Contato** |
| ![Astronauta ao lado da foto e da formação](prints/sobre.webp) | ![Vamos conversar, com a Terra vista da Lua](prints/contato.webp) |

No celular:

<img src="prints/celular-topo.webp" alt="Topo no celular" width="230"> <img src="prints/celular-projeto.webp" alt="Projeto no celular" width="230"> <img src="prints/celular-contato.webp" alt="Contato no celular" width="230">

## Como funciona

- **A queda.** A rolagem aproxima o vídeo do buraco negro enquanto o vídeo do túnel se abre em círculo, por dentro da sombra. O nome estica ao cair, usando o eixo de largura da fonte. Tudo em JavaScript puro, em [`js/cena.js`](js/cena.js).
- **Vídeos leves.** As cinco gravações somavam 2,2 GB. Viraram loops de 8 a 12 segundos, com 1,6 a 3,6 MB cada um em AV1. O túnel só é baixado quando a pessoa começa a rolar, e os outros quando estão perto de aparecer. Todos param quando saem da tela.
- **A rota dos planetas.** A trajetória é uma linha só, com seis planetas em ordem: data, nome e uma frase. Eles crescem conforme chegam em hoje, e clicar em um abre o projeto. Os planetas são desenhados por código, em [`scripts/planetas.py`](scripts/planetas.py).
- **Projetos com prova.** Cada um diz o que é, qual foi a minha parte e onde conferir. Os números de commits vêm do Git.
- **HTML pronto.** O texto dos projetos já está no `index.html`. Buscadores e leitores sem JavaScript conseguem ler tudo.

## Acessibilidade

- O botão **Pausar vídeos** fica sempre visível, e a escolha é lembrada.
- Quem ativou "reduzir movimento" no sistema vê fotos no lugar dos vídeos e não passa pela animação da queda.
- Com economia de dados ligada no navegador, os vídeos não são baixados sozinhos.
- Testado de 320 a 1920 pixels de largura, sem rolagem lateral da página.

## Como editar

Só é preciso ter o [Node.js](https://nodejs.org). Não há pacotes para instalar.

```bash
# 1. edite os textos e projetos em scripts/dados.mjs
# 2. gere a página
node scripts/gerar.mjs
# 3. veja no navegador, em http://localhost:8000
python3 -m http.server
```

Não edite o `index.html` diretamente: o passo 2 escreve por cima dele. Depois do `git push`, o GitHub Pages publica em alguns minutos.

| Arquivo | Para que serve |
| --- | --- |
| `scripts/dados.mjs` | Projetos, tecnologias e paradas da rota |
| `scripts/modelo.html` | Estrutura da página e textos das seções |
| `scripts/gerar.mjs` | Junta os dois e escreve o `index.html` |
| `scripts/planetas.py` | Desenha os planetas (só é preciso rodar se quiser mudá-los) |
| `scripts/preparar-videos.sh` | Transforma gravações em loops leves |
| `css/estilo.css` | Cores, fonte e layout |
| `js/cena.js` | Vídeos e animação da queda |

## Como reaproveitar no dia a dia

- **Seu próprio portfólio:** troque os dados, a foto e os vídeos.
- **Vídeo de fundo em qualquer site:** `preparar-videos.sh` gera o loop sem emenda, a versão de celular e a foto de capa.
- **Apresentar um produto ou evento:** a passagem em círculo de um vídeo para outro funciona com qualquer par de vídeos.

## Leia também

- [Passo a passo de como esta página foi feita](docs/PASSO-A-PASSO.md)
- [Créditos e direitos dos vídeos, da fonte e dos ícones](CREDITOS.md)

Página feita por Guilherme Barros com o Claude como par de programação.
