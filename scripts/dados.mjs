// Todo o conteúdo do portfólio fica aqui. Depois de editar, rode: node scripts/gerar.mjs
// Projeto (lista P): id = âncora, l = área, d = data no mapa, s = nome curto no mapa, t = título,
// r = resumo de uma linha, w = o que é, p = minha parte, e = onde conferir, k = tecnologias, img = imagem.
const L={ia:{n:'IA aplicada',c:'#ff9a4d'},web:{n:'Web e produto',c:'#4fe0e6'},jogo:{n:'Jogos e 3D',c:'#ff7ab8'},ferr:{n:'Ferramentas',c:'#ffd21f'}};
const P=[
{id:'economia',r:'Quatro agentes que cuidam de gastos e alimentação',l:'ia',d:'2026-11-24',s:'EconoMIA, agentes',t:'EconoMIA',img:'economia',
w:'Assistente de finanças pessoais e alimentação com quatro agentes: conversa, receitas com RAG, leitura de recibos por foto e diagnóstico de gastos. Projeto do Challenge 2 da Residência em IA, feito em equipe.',
p:'Minha parte: o Communication Agent do grafo de verificação em LangGraph, com spec e teste de contrato do prompt, e o frontend em React e TypeScript (abaixo).',
e:'<a href="https://github.com/challenge2-qualidade-vida/challenge2-qualidade-de-vida">challenge2-qualidade-de-vida</a>: 176 dos 619 commits são meus, de outubro a dezembro de 2026. Teste a <a href="economia/">demonstração no navegador</a>, com respostas gravadas nos testes do projeto.',
k:['Python','FastAPI','LangGraph','Qdrant','Ollama','RAG']},
{id:'healthcheck',r:'Confere alegações de saúde e mostra as fontes',l:'ia',d:'2026-09-14',s:'HealthCheck IA',t:'HealthCheck IA',img:'healthcheck',
w:'Verifica alegações de saúde encontradas no Google. Uma extensão do Chrome captura os resultados, a API em FastAPI busca evidências por similaridade semântica e um LLM local classifica a alegação e explica, mostrando as fontes originais.',
p:'Projeto individual. Avaliado num conjunto separado de 200 alegações: 75,5% de acurácia, 79,7% de precisão macro e 72,9% de F1 macro, com os experimentos registrados no MLflow.',
e:'<a href="https://github.com/dida0982/HealthCheck_IA">HealthCheck_IA</a>: 50 commits em setembro de 2026.',
k:['Python','FastAPI','sentence-transformers','LLM local','MLflow','Extensão do Chrome']},
{id:'vagas',r:'Currículo e carta sob medida, com a minha aprovação antes do envio',l:'ia',d:'2026-10-07',s:'Robô de vagas',t:'Robô de candidaturas',img:'vagas',
w:'Busca vagas de TI no LinkedIn e nos e-mails de alerta, filtra pela minha área, gera currículo e carta sob medida para cada vaga com a API do Claude e só se candidata depois que eu aprovo numa página de revisão.',
p:'A IA só pode usar os dados de um arquivo de perfil: reescreve e reorganiza, mas não inventa anos, empresas ou números. O que a vaga pede e eu não tenho aparece como lacuna.',
e:'Repositório privado (vagas-auto), outubro de 2026. Posso mostrar o código numa entrevista.',
k:['Python','API da Anthropic','Automação de navegador','Gmail']},
{id:'rag',r:'As etapas de um RAG, em código curto e comentado',l:'ia',d:'2026-10-27',s:'RAG na prática',t:'RAG na prática',img:'rag',
w:'Assistente de perguntas frequentes de um restaurante fictício que responde só com o que está no FAQ: divide o texto em trechos com sobreposição, guarda no ChromaDB e envia ao modelo os dois trechos mais próximos da pergunta.',
p:'Implementação curta e comentada, feita para estudar cada etapa do RAG.',
e:'<a href="https://github.com/dida0982/rag_na_pratica">rag_na_pratica</a>: 11 commits, setembro e outubro de 2026.',
k:['Python','ChromaDB','OpenAI']},
{id:'broadcast',r:'Mensagens em massa para vários clientes isolados',l:'web',d:'2026-10-17',s:'Broadcast SaaS',t:'Broadcast, SaaS multi-tenant',img:'broadcast',
w:'Envio de mensagens em massa para contatos, imediato ou agendado. Cada cliente só vê os próprios dados, garantido pelas regras do Firestore. O agendamento roda numa Cloud Function.',
p:'Feito como teste prático full stack. A demo está publicada; as Cloud Functions estão prontas, mas não publicadas, porque exigem o plano pago do Firebase.',
e:'<a href="https://github.com/dida0982/broadcast-teste-pratico">broadcast-teste-pratico</a> e <a href="https://broadcast-guilherme.web.app">demo publicada</a>.',
k:['React','TypeScript','Firebase','Cloud Functions','Material UI']},
{id:'economia-front',r:'A interface do EconoMIA em React e TypeScript',l:'web',d:'2026-11-05',s:'Frontend do EconoMIA',t:'Frontend do EconoMIA',img:'economiafront',
w:'Recriei em React e TypeScript o protótipo de interface que o grupo aprovou: telas de conversa com respostas por SSE, recibos, perguntas e verificação, um cliente gerado a partir do contrato OpenAPI da API e uma cena 3D.',
p:'Testes de unidade e comparação visual com o protótipo antigo usando Playwright.',
e:'Commits de novembro de 2026 em <a href="https://github.com/challenge2-qualidade-vida/challenge2-qualidade-de-vida">challenge2-qualidade-de-vida</a>, na pasta frontend. As telas abrem na <a href="economia/">demonstração</a>, com respostas gravadas.',
k:['React','TypeScript','Vite','Playwright','OpenAPI']},
{id:'cerne',r:'Blog sem framework, com busca, tema claro e escuro',l:'web',d:'2026-08-04',s:'Blog Cerne',t:'Blog Cerne',img:'cerne',
w:'Blog de tecnologia em HTML, CSS e JavaScript puro, sem framework: tema claro e escuro, busca instantânea, menu acessível por teclado, carregamento preguiçoso de imagens e metadados para SEO.',
p:'Projeto individual.',
e:'<a href="https://github.com/dida0982/blogcerne">blogcerne</a>: agosto de 2026.',
k:['HTML','CSS','JavaScript','Acessibilidade']},
{id:'sites',r:'Os primeiros projetos, de quando comecei',l:'web',d:'2024-04-29',s:'Primeiros sites',t:'Primeiros sites',img:'sites',
w:'Páginas em HTML, CSS e JavaScript feitas enquanto aprendia: uma calculadora de IMC, páginas de apresentação e uma página de academia online.',
p:'Ficam aqui como ponto de partida da linha.',
e:'Repositórios de 2024, como <a href="https://github.com/dida0982/IMCerto">IMCerto</a>.',
k:['HTML','CSS','JavaScript']},
{id:'confrontation',r:'FPS multiplayer 5 contra 5 com voz e bots',l:'jogo',d:'2026-10-07',s:'Confrontation',t:'Confrontation',img:'confront',
w:'Jogo de tiro em primeira pessoa, multiplayer 5 contra 5, com chat de voz por proximidade e bots em três dificuldades. Feito só com ferramentas gratuitas.',
p:'Projeto individual, com documentação de cada etapa: armas, mapa, multiplayer, voz e bots.',
e:'<a href="https://github.com/dida0982/Confrontation">Confrontation</a>: 50 commits em outubro de 2026.',
k:['Godot 4','GDScript','Multiplayer']},
{id:'susanna',r:'Animações 3D de um assistente de saúde pública',l:'jogo',d:'2026-10-16',s:'SUSANNA, animações',t:'SUSANNA',img:'susanna',
w:'Assistente virtual de saúde pública do Distrito Federal, feito em equipe na Residência em IA, com RAG, guarda clínica e LLM local.',
p:'Minha parte: as animações 3D em Three.js e as imagens da tela inicial.',
e:'<a href="https://github.com/Andre-Atlas/SUSANNA-HEALTHCHECK">SUSANNA-HEALTHCHECK</a>: 5 dos 86 commits são meus, em outubro de 2026.',
k:['Three.js','Trabalho em equipe']},
{id:'cosmos',r:'Pilote uma nave e aprenda computação',l:'jogo',d:'2026-11-07',s:'Cosmos do Código',t:'Cosmos do Código',img:'cosmos',
w:'Jogo 3D em português para aprender computação: você pilota uma nave entre planetas, pousa e entra em temas. No planeta da IA, você vira a mensagem que atravessa um chatbot com RAG.',
p:'Projeto pessoal em andamento, com dois temas prontos e 15 planetas no mapa.',
e:'Repositório privado (cosmos-do-codigo), novembro de 2026.',
k:['Godot 4','GDScript','3D']},
{id:'corretor',r:'Corrige o português e explica a regra',l:'ferr',d:'2026-12-09',s:'Extensões de texto',t:'Corretor de Português',img:'corretor',
w:'Extensão do Chrome que corrige crase, vírgula, acentuação e concordância e explica a regra de cada erro. Usa o LanguageTool ou um LLM (Gemini ou Claude) e também funciona em qualquer programa do Windows com um atalho.',
p:'Projeto individual.',
e:'<a href="https://github.com/dida0982/corretor-de-portugues">corretor-de-portugues</a>: dezembro de 2026.',
k:['JavaScript','Manifest V3','LLMs']},
{id:'leitor',r:'Lê em voz alta o texto que você selecionar',l:'ferr',d:'2026-12-09',t:'Leitor de Texto e Leitor das respostas',img:'leitor',
w:'Uma extensão do Chrome que lê em voz alta, em português, o texto selecionado em qualquer site, e uma página que lê respostas marcando a palavra falada. Nada sai do navegador.',
p:'Projetos individuais, feitos para estudar ouvindo.',
e:'<a href="https://github.com/dida0982/leitor-de-texto">leitor-de-texto</a> e <a href="https://github.com/dida0982/leitor-das-respostas">leitor-das-respostas</a>: dezembro de 2026.',
k:['JavaScript','Web Speech API','Manifest V3']}
];
const IMG={economia:'img/economia-agentes.webp',healthcheck:'img/healthcheck.webp',vagas:'img/robo-de-vagas.webp',rag:'img/rag-na-pratica.webp',broadcast:'img/broadcast.webp',economiafront:'img/economia-frontend.webp',cerne:'img/blog-cerne.webp',sites:'img/imcerto.webp',susanna:['img/susanna-apresentacao.webp','img/susanna-inicio.webp'],cosmos:'img/cosmos-do-codigo.webp',corretor:'img/corretor.webp',leitor:'img/leitor.webp',confront:'img/confrontation.webp'};
const ALT={economia:'Os quatro gatos da EconoMIA, um para cada agente: Mia, Recibaldo, Miau-ricio e Cifrão',healthcheck:'Card do HealthCheck IA com a classificação da alegação, a explicação e as evidências com a fonte e a similaridade',vagas:'Página de revisão do robô com uma vaga de exemplo, as palavras-chave da vaga e o que fica de fora do currículo',rag:'Trecho do parte_2.py: busca dos dois trechos mais próximos no ChromaDB e o prompt que limita a resposta ao FAQ',broadcast:'Tela de entrada da demo publicada do Broadcast',economiafront:'Tela inicial do frontend da EconoMIA em React, com a cena 3D da Mia e da cesta',cerne:'Página inicial do Blog Cerne no tema escuro',sites:'Calculadora de IMC do IMCerto mostrando um resultado',susanna:['Guilherme e um colega apresentando a SUSANNA na Residência em IA, com o logo na tela','Tela inicial da SUSANNA com a mascote em 3D'],cosmos:'Tela de abertura do Cosmos do Código, com os planetas de cada tema da computação',corretor:'Painel do Corretor de Português ao lado de um e-mail, com os erros destacados',leitor:'Texto selecionado numa página, com a barra de leitura em voz alta no canto',confront:'Vista aérea do mapa do porto do jogo Confrontation'};
// Rota da trajetória: seis paradas, em ordem. id = projeto que abre, q = quando, t = nome, f = frase curta.
// A primeira parada usa img/planetas/1.webp, a segunda 2.webp e assim por diante.
const ROTA=[
{id:'sites',q:'2024',t:'Primeiros sites',f:'Comecei com páginas simples em HTML, CSS e JavaScript.'},
{id:'cerne',q:'Agosto de 2026',t:'Blog Cerne',f:'Um site completo, com busca e tema claro e escuro.'},
{id:'healthcheck',q:'Setembro',t:'HealthCheck IA',f:'IA que confere alegações de saúde e mostra as fontes.'},
{id:'confrontation',q:'Outubro',t:'Confrontation',f:'Um jogo de tiro online, com times de cinco, voz e bots.'},
{id:'economia',q:'Novembro',t:'EconoMIA',f:'Em equipe, um assistente com quatro agentes de IA.'},
{id:'corretor',q:'Dezembro',t:'Corretor de Português',f:'Uma extensão que corrige o texto e explica a regra.'}];
// logos das tecnologias (img/icons)
const TI={Python:'python',FastAPI:'fastapi',LangGraph:'langgraph',Qdrant:'qdrant',Ollama:'ollama',MLflow:'mlflow',React:'react',TypeScript:'typescript',Vite:'vite',Firebase:'firebase','Cloud Functions':'firebase','Material UI':'mui',HTML:'html5',CSS:'css',JavaScript:'javascript','Godot 4':'godotengine','Three.js':'threedotjs','API da Anthropic':'anthropic',Gmail:'gmail','Extensão do Chrome':'googlechrome','Manifest V3':'googlechrome','sentence-transformers':'huggingface',OpenAPI:'openapiinitiative',GDScript:'godotengine'};
// ícones de linha para o que não tem logo
const G={
rag:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><circle cx="11.5" cy="13" r="3"/><path d="m13.7 15.2 2.6 2.6"/>',
db:'<ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13"/><path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/>',
api:'<path d="M8 4C5 4 6 10 3 12c3 2 2 8 5 8"/><path d="M16 4c3 0 2 6 5 8-3 2-2 8-5 8"/><circle cx="12" cy="12" r="1.2"/>',
stream:'<path d="M3 8c3-3 6 3 9 0s6 3 9 0"/><path d="M3 13c3-3 6 3 9 0s6 3 9 0"/><path d="M3 18c3-3 6 3 9 0s6 3 9 0"/>',
test:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18"/><path d="m8 14 2.5 2.5L16 11"/>',
chart:'<path d="M4 20V4"/><path d="M4 20h16"/><path d="M8 16v-4"/><path d="M12 16V8"/><path d="M16 16v-6"/>',
net:'<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.3 8.2 10.5 16M15.7 8.2 13.5 16M8.5 7h7"/>',
chip:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/><path d="M10 10h4v4h-4z"/>',
kanban:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/><path d="M5.5 8h1.5M11.5 8h1M11.5 11h1M17 8h1.5"/>'};
const S=[
['IA e dados',[['rag','RAG','com fontes citadas'],['langgraph','LangGraph','agentes'],['qdrant','Qdrant','busca vetorial'],['*db','ChromaDB','busca vetorial'],['huggingface','sentence-transformers','embeddings'],['ollama','Ollama','LLMs locais'],['*api','API da OpenAI'],['anthropic','API da Anthropic'],['googlegemini','API do Gemini'],['mlflow','MLflow','experimentos'],['pandas','pandas']]],
['Backend',[['python','Python'],['fastapi','FastAPI'],['openapiinitiative','APIs REST','contrato OpenAPI'],['*stream','SSE','respostas em fluxo'],['firebase','Firebase','Cloud Functions'],['sqlite','SQLite']]],
['Frontend',[['react','React'],['typescript','TypeScript'],['vite','Vite'],['mui','Material UI'],['tailwindcss','Tailwind CSS'],['html5','HTML'],['css','CSS'],['javascript','JavaScript','sem framework'],['googlechrome','Extensões do Chrome','Manifest V3'],['threedotjs','Three.js']]],
['Qualidade e entrega',[['pytest','pytest'],['*test','Playwright','testes de interface'],['*chart','Avaliação de modelos','com métricas'],['git','Git'],['github','GitHub','e GitHub Projects'],['firebase','Firebase Hosting']]],
['Jogos e 3D',[['godotengine','Godot 4','GDScript'],['*net','Multiplayer em rede'],['threedotjs','Three.js']]]];
export{ROTA,L,P,IMG,ALT,TI,G,S};
