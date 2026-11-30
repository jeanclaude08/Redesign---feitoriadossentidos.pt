# Feitoria dos Sentidos — Proposta de Redesign

## 1. Nome do aluno e identificação da turma
- **Nome:** Jean-Claude
- **Turma:** 26.0043 - UX_UI DESIGN

## 2. Título e breve descrição do projeto
**Feitoria dos Sentidos — Website Académico**  
Proposta de redesign do website do restaurante **Feitoria dos Sentidos** (Oliveira de Azeméis), desenvolvido no âmbito da **UFCD 0154 (Estilos em CSS)**. Inclui uma página principal (`index.html`) com navegação por secções (apresentação, história, menu, galeria, avaliações, momentos especiais, take-away e localização) e três páginas secundárias com galerias de eventos (`pages/`).

> Projeto académico — website não oficial.

## 3. Ligações do projeto
- **Website Original:** https://feitoriadossentidos.pt/
- **Website Redesign (GitHub Pages):** https://jeanclaude08.github.io/Redesign---feitoriadossentidos.pt/
- **Repositório GitHub:** https://github.com/jeanclaude08/Redesign---feitoriadossentidos.pt

## 4. Descrição do conceito visual
Design limpo e acolhedor, inspirado na gastronomia italiana e mediterrânica do espaço. Combina fotografia gastronómica com uma paleta quente: tons creme e branco no modo diurno e carvão escuro no modo noturno, usando o dourado (`#d4a359`) como cor de destaque.

## 5. Tecnologias utilizadas
- **HTML5:** estrutura semântica (`nav`, `main`, `section`, `iframe` e `footer`).
- **CSS3 (`css/style.css` e `css/galeria.css`):** variáveis CSS (`:root` e `:root:has(#modo-escuro:checked)`), Flexbox, CSS Grid, `clamp()`, transições e media queries.
- **Bootstrap 5.3.9 (CDN):** grelha responsiva (`container`, `row`, `col`, `row-cols-*`), barra de navegação (`navbar`), cartões (`card`) e carrossel (`carousel`).
- **Bootstrap Icons 1.11.3 & Google Fonts:** ícones de interface e tipografia *IBM Plex Serif*.
- **JavaScript (`script/dark-light.js` e `script/galeria.js`):** gravação do tema no `localStorage` e galeria ampliada.
- **Git, GitHub e GitHub Pages:** controlo de versões e publicação online.

## 6. Diferenças entre os modos diurno e noturno
Alternância controlada por uma checkbox (`#modo-escuro`) no cabeçalho, alterando apenas os valores das variáveis em `:root`:
- **Modo diurno:** fundo creme (`#f5f4f0`), superfícies brancas (`#ffffff`), texto escuro (`#18181b`), texto secundário (`#3b3b3b`), linhas (`#dcd6ca`) e destaque dourado (`#d4a359`).
- **Modo noturno:** fundo escuro (`#18181b`), superfícies escuras (`#222021`), texto claro (`#f5f4f0`), texto secundário (`#d4d4d4`), tons suaves (`#2e2a27`), linhas (`#3f3a36`), destaque dourado (`#d4a359`) e inversão do logótipo (`filter: invert(1)`).

## 7. Principais variáveis CSS
- **Fundos e superfícies:** `--cor-fundo`, `--cor-superficie`, `--cor-suave`
- **Textos e destaque:** `--cor-texto`, `--cor-texto-secundario`, `--cor-destaque`
- **Linhas, sombras e tempos:** `--cor-linha`, `--sombra`, `--duracao`

## 8. Três transições CSS implementadas
1. **Botões (`.button` e `.btnProjeto`):** declaração abreviada `transition` combinando `background-color`, `color` e `border-color` (`350ms ease-in` e `all 0.3s ease`) para suavizar o *hover*.
2. **Ícones sociais e logótipo (`.redes-sociais a` e `.navbar-brand img`):** `transition` sobre `color`, `transform` (`translateY(-2px)`) e `filter` (`200ms` e `0.25s ease`).
3. **Destaque do menu e botão de tema (`.bg-image` e `.botao-tema`):** `transition` sobre `transform` (`0.6s`, com `scale(1.05)` ao passar o rato) e propriedades do alternador (`var(--duracao)`).

## 9. Fontes e recursos externos
- **Bootstrap 5.3.9 e Bootstrap Icons 1.11.3:** CDN jsDelivr.
- **Tipografia:** *IBM Plex Serif* (Google Fonts).
- **Galeria (Lightbox):** código externo adaptado em `css/galeria.css` e `script/galeria.js`.
- **Fotografias e logótipo:** imagens do restaurante *Feitoria dos Sentidos* guardadas na pasta `img/`.
- **Mapa:** incorporação via Google Maps (`<iframe>`).

## 10. Dificuldades encontradas e soluções adotadas
- **Persistência do modo noturno:** Ao recarregar ou mudar de página, o tema voltava ao claro. **Solução:** uso de `localStorage` em `script/dark-light.js` para guardar a escolha do utilizador.
- **Galeria de eventos:** Criar uma galeria com ampliação de raiz era complexo. **Solução:** adaptação de uma galeria já pronta (`galeria.css` e `galeria.js`) ao estilo do site.
- **Imagens no GitHub Pages:** Caminhos com `/` falhavam online por o site estar numa subpasta. **Solução:** troca para caminhos relativos (`../img/...` e `./img/...`).
- **Scroll lateral no mobile e contraste no rodapé:** Larguras fixas no mapa empurravam o ecrã no telemóvel e a classe `text-light` do Bootstrap escondia o rodapé no modo claro. **Solução:** ajuste do mapa para `100%` em `@media (max-width: 768px)` e remoção das classes fixas de cor do Bootstrap no rodapé.
