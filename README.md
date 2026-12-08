# Pedro Mattos — Portfólio de TI, automação e desenvolvimento web

Portfólio estático em HTML, CSS e JavaScript puro. Não tem dependências, build nem variáveis de ambiente. Em produção, a Vercel serve os arquivos diretamente.

## Executar localmente

Com Node.js instalado, na raiz do repositório:

```sh
node tools/serve.mjs
```

Abra http://127.0.0.1:3000. Para usar outra porta: `node tools/serve.mjs 3001`. Encerre com Ctrl+C. O servidor só escuta na própria máquina e não é usado em produção.

## Estrutura

- `index.html`: todo o conteúdo da página.
- `style.css`: cores, fontes e espaçamentos como variáveis no topo (`:root`), seguidos dos estilos de cada seção e das regras para telas menores.
- `script.js`: o fluxo da abertura, a imagem ampliada do projeto e o destaque do menu.
- `img/`: foto, captura da Drop Criativa e favicon.
- `tools/serve.mjs`: servidor local sem pacotes externos.

## Seções da página

1. **Abertura**: a frase principal e um painel interativo, "Novo cliente no Google Workspace", com as cinco etapas de uma implantação. O botão "À mão" mostra como cada etapa seria feita manualmente, e "Automatizado" marca as etapas uma a uma, como um script rodando. É um exemplo ilustrativo, e o próprio painel avisa isso.
2. **Sobre**: foto e trajetória, do suporte ao desenvolvimento.
3. **Experiência**: linha do tempo com cargos, empresas e datas.
4. **Projetos**: a Drop Criativa (com imagem ampliável) e um espaço reservado para o próximo estudo de caso.
5. **Ferramentas e formação**.
6. **Contato**: e-mail, WhatsApp, LinkedIn e GitHub.

## Direção visual

Fundo cinza mineral (`#eceef0`), texto quase preto (`#1d2127`), azul cobalto (`#2b46d6`) para marca, links e foco, e amarelo (`#f2b93b`) reservado para indicar "etapa concluída" no fluxo. Os títulos usam Bricolage Grotesque e o texto corrido usa Manrope, ambas do Google Fonts, com Arial como alternativa. O fluxo da abertura é o único elemento de destaque, e o resto da página fica propositalmente mais sóbrio.

## Acessibilidade e funcionamento sem JavaScript

- O site funciona sem JavaScript: o fluxo aparece com as etapas concluídas, e "Ampliar imagem" é um link que abre a imagem. O JavaScript só acrescenta interação: revela os botões do fluxo e, em telas a partir de 700px, abre a imagem numa janela por cima da página.
- Há um link "Pular para o conteúdo", e o contorno de foco é visível em todos os fundos (azul no claro, amarelo nos painéis escuros).
- Os links do menu param abaixo do cabeçalho fixo (`scroll-margin-top`).
- Os contrastes de texto seguem o mínimo da WCAG AA (4,5:1).
- Quem ativa "reduzir movimento" no sistema vê o fluxo já concluído, sem animação.
- O layout se adapta até telas de 320px.

## Informações para complementar

- Drop Criativa: período, entregas concretas, tecnologias e integrações, resultados verificáveis e eventual repositório público.
- Próximo estudo de caso: trocar o espaço reservado em `index.html` (procure por "Espaço reservado") pelo próximo projeto real, com nome, problema, contribuição, tecnologias, links e imagens.

## Skill de design

`frontend-design`, do repositório oficial `anthropics/skills` (revisão `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f`, licença Apache 2.0), instalada só neste projeto. A cópia original fica em `.agents/skills/frontend-design`, e uma cópia idêntica em `.claude/skills/frontend-design` permite que o Claude Code a use. Antes da instalação, as instruções e a licença foram lidas, e nenhum script remoto foi executado. A origem completa está no `SOURCE.md` da skill.
