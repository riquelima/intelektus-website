# Intelektus — jogo

> O portfólio da Intelektus como **plataforma de navegador**: a página é o
> nível, o personagem é um robô 3D e cada seção do site é uma fase que você
> atravessa para chegar ao contato.

Inspired by the architecture of Pedro Santiago's portfolio (a page-as-level
platformer), rebuilt here with a **fully 3D character**, a **colourful** world
and Intelektus's own content.

---

## ▶️ Running

Static site, no build step:

```bash
npx serve .          # or: python3 -m http.server 8000
```

Then open `http://localhost:3000`.

Deploy: this folder is a complete static project — `vercel deploy` or any
static host works as-is.

It also ships inside the main site: `npm run build` copies it to
`public/jogo/` (source of truth stays in `game/`), and the site serves it at
**`/jogo/`** on the same deploy. The footer links to it.

---

## 🎮 How it plays

| Action | Keyboard | Touch |
|---|---|---|
| Move | `←` `→` (or `A`/`D`) | ◀ ▶ |
| Jump | `Space` (or `W`/`↑`), twice for a double jump | ▲ |
| Drop through / slam | `↓` (or `S`) — in the air it's a ground pound | ▼ |
| Pause | `P` or `Esc` | ❚❚ |
| Mute | `M` | ♪ |

Each phase has a **hole in its floor**. Find it, drop through, land on the
next phase. Collect the bits, the skill seals and the project trophies on the
way. Stomp the bugs. The timer starts when you move.

The whole page stays readable without playing — `Jogar` only adds the game
layer.

---

## 🧱 Architecture

The core trick, inherited from the reference and implemented from scratch:

> **The document IS the level.** The camera is the page scroll.

```
index.html          the level — semantic sections, marked up with data-*
css/estilo.css      design system (Vercel structure, vivid palette)
js/mundo.js         reads the DOM and measures it into platforms/entities
js/jogo.js          physics, camera, states, HUD
js/cena3d.js        the WebGL world: robot, props, entities, particles
js/efeitos3d.js     spring physics that makes the page react to the robot
js/qualidade.js     auto quality (alto / medio / baixo)
js/som.js           Web Audio synthesised SFX — no audio files
js/site.js          nav, progress, reveal-on-scroll
```

### The DOM is the level

`mundo.js` reads the page and turns it into geometry:

| Atributo | Significado |
|---|---|
| `data-fase` | a section is a phase (a level) |
| `data-plat` | the element's **top edge** is a platform |
| `data-pouso` | the landing platform and checkpoint of the phase |
| `data-letras` | a title whose letters become per-letter platforms |
| `data-bits` | collectible code fragments |
| `data-skill` | collectible skill seals (`name|other`) |
| `data-trofeu` | project trophy |
| `data-cafe` | coffee: restores one life |
| `data-bugs` | enemies that patrol the platform |
| `data-glitch` | floating hazards |

Positions are measured with `offsetTop`/`offsetLeft` walking `offsetParent`,
so CSS animations never move the physics. The page scrolls because the game
scrolls it: `E.cam` follows the robot and calls `window.scrollTo`.

### Two WebGL layers

| Canvas | z-index | Content |
|---|---|---|
| `#cena3d` | 1 | the world behind the text: phase props, dust |
| `#jogo` | 40 | the robot and the collectibles, in front of the text |

Both share one camera, so 3D and 2D never drift. The world is centred on the
visible band of the page (`camera.y = -(scrollY + H/2)`), which puts every 3D
object exactly where the CSS puts its DOM counterpart.

### The robot

No model file. It is built from rounded boxes and spheres:

- rounded-box helper that deforms a subdivided cube into a real rounded box
  (with the radius clamped to the smallest dimension, so thin panels stay flat)
- a real skeleton: nested groups for hips, torso, head, two arms, two legs
- a pose machine that drives the joints from game state — running, jumping,
  falling, punching, taking damage — with no keyframes anywhere
- squash & stretch fed from the physics, a blinking visor, an antenna bulb
  and a thruster that flares on the way up

### The phase props

Five archetypes, one per phase group, all procedural:

`nucleo` (icosahedral core) · `pilhas` (stacked server decks) · `porticos`
(rings and pillars) · `telas` (interface panels) · `orbes` (a constellation of
glass spheres linked by light).

Each rises from below as its phase arrives and tints the scene with its colour.

---

## ⚙️ Performance

`qualidade.js` guesses the device tier from cores, memory, `saveData`, the
WebGL renderer string (software rendering counts as weak) and pointer type —
then watches real FPS and steps **down** if the device can't keep up (never
up, so it never oscillates). The player can pin the tier in the pause panel.

Tiers scale DPR (1.7 / 1.3 / 1.0), particle count and material complexity.
On mobile the pixel scale drops from 3 to 2 and the whole physics is
rescaled by `k = esc / 3`.

`prefers-reduced-motion` is honoured throughout.

---

## 📦 Assets

| File | Origin |
|---|---|
| `fonts/*.woff2` | Geist + Geist Mono, latin subset, self-hosted |
| `vendor/three.min.js` | three.js r128, vendored |
| `assets/marca.png` | the Intelektus mark |
| `assets/og.png` | social preview (composed from a generated 3D render) |

Every 3D object, texture and sound effect is generated in code. There are no
image or audio files in the game itself.

---

## ✅ Verified

Checked in a real browser (Chromium + WebGL):

- 9 phases, 74 platforms, 9 floors measured from the live DOM
- robot-to-platform alignment: **0 px** drift, measured by projecting the
  model through the actual camera and comparing with the DOM edge
- full descent: every hole traversable, all 9 phases reached, game ends
- 0 console errors, 0 page errors, at 1440×900 and 390×844
- mobile: pixel scale 2, touch controls active, DPR clamped
