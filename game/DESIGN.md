# Design System — Intelektus, jogo

> O jogo é a própria página. A estrutura de layout, a tipografia e a paleta
> seguem o DNA da Vercel (grade, hairlines de 1px, mono em caixa alta,
> tipografia apertada, cantos vivos); a camada 3D traz cor, luz e volume.

## 🎨 Paleta

| Papel | Valor | Uso |
|---|---|---|
| `--fundo` | `#05060f` | vazio profundo, base de tudo |
| `--fundo-2` | `#0a0c1c` | segundo plano da aurora |
| `--painel` | `rgba(14,17,38,.70)` | cartões (com backdrop blur) |
| `--fio` | `rgba(140,152,220,.16)` | hairlines de 1px |
| `--fio-2` | `rgba(155,168,235,.32)` | bordas em destaque |
| `--texto` | `#f4f5ff` | texto principal |
| `--texto-2` | `#a9aed6` | texto de apoio |
| `--texto-3` | `#6d72a4` | legendas, rótulos |
| `--violeta` | `#7c5cff` | acento primário (chave, botão) |
| `--ciano` | `#22e4e4` | acento de sistema (destaque, vivo) |
| `--magenta` | `#ff3dae` | perigo, bug, vida perdida |
| `--ambar` | `#ffb020` | coletável raro (skill, troféu) |
| `--lima` | `#7ce38b` | sucesso, final de fase |

**Cor na fase.** Cada fase tinge a cena 3D: a cor vira a luz de preenchimento
da fase (`PointLight`), a cor da poeira e o halo do chão. A paleta é a mesma
em todas — muda a dose.

## ✒️ Tipografia

| Elemento | Tamanho | Peso | Letter-spacing | Cor |
|---|---|---|---|---|
| `h1` (heroi) | `clamp(46px, 12.5vw, 152px)` | 800 | `-0.045em` | gradiente branco→ciano |
| `h2` (fase) | `clamp(30px, 4.6vw, 60px)` | 700 | `-0.032em` | gradiente branco→lavanda |
| `.kicker` | `11.5px` | 500 | `0.14em` | `--ciano`, caixa alta |
| `p` | `clamp(15.5px, 1.4vw, 17.5px)` | 400 | normal | `--texto-2` |
| `.btn` | `14px` | 550 | `-0.005em` | `--texto` |
| HUD / mono | `10.5–13px` | 400–700 | `0.04–0.12em` | `--texto` |

Fontes: **Geist** (texto) e **Geist Mono** (rótulos, HUD, números).
Ambas locais em `fonts/`, subset latino, woff2.

## 🌑 Materiais

| Superfície | Tratamento |
|---|---|
| Fundo | aurora radial (violeta → ciano → magenta) sobre vazio, grade de 68px a 5.5% |
| Cartão | `rgba(14,17,38,.70)` + `blur(14px)` + borda 1px `--fio` |
| Botão primário | gradiente violeta→ciano, texto `#04060f`, sombra colorida |
| Chão da fase | régua de 10px: topo violeta 85%, linha ciano 34%, base quase opaca |
| Robô (3D) | corpo violeta metálico, articulações grafite, viseira ciano emissiva, núcleo magenta, detalhes âmbar |
| Peças de fase | 5 arquétipos: núcleo icosaédrico, pilha de placas, pórticos, painéis em anel, órbes |

## 🧩 Grid

- Coluna de conteúdo: `max-width: 780px`, alternando esquerda/direita por fase.
- Grade de cartões: `repeat(auto-fit, minmax(268px, 1fr))` com gap 14px.
- Métrica de base: 4px. Raio padrão: 14px (cartão), 999px (botão), 10px (painel).

## 📱 Responsividade

| Breakpoint | Mudança |
|---|---|
| `1080px` | links da nav somem, o botão Jogar encosta na direita |
| `760px` | fase deixa de ter altura mínima; HUD e colunas em 1 coluna |
| `460px` | stack e contato em 1 coluna; trilho de profundidade some |

No celular a arte usa `esc = 2` (pixel de 2px) e a física é reescalada por
`k = esc / 3`. Toque: botões ◀ ▶ ▼ ▲ com `pointer-events` próprios.

## 🎮 HUD

Canto superior esquerdo: vidas (corações), cronômetro, pontos, fase atual.
Canto superior direito: som e pausa. Direita: trilho de profundidade com uma
marca por fase. Rodapé: dica contextual. Tudo em Geist Mono, 10–13px.

## 🖥️ Camadas

```
z 90  .painel          pausa / fim de jogo
z 70  .nav
z 65  .toque          controles de toque
z 60  .hud
z 40  #jogo           PERSONAGEM e entidades (3D, na frente do texto)
z  2  main            conteúdo da página
z  1  #cena3d         MUNDO: peças de fase e poeira (3D, atrás do texto)
z  0  body::before/after  aurora e grade
```

O texto da página fica **entre** as duas camadas 3D: as peças de fase aparecem
atrás dele, o personagem passa por cima. É a mesma leitura do site de
referência, com a diferença de que aqui o personagem é um modelo 3D real.
