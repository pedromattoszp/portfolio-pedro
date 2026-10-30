# Pedro Mattos — Entre forma e sistema

Portfólio estático em HTML, CSS e JavaScript. Não há dependências de aplicação, instalação de pacotes, build ou variáveis de ambiente obrigatórias. A configuração de hospedagem da Vercel permanece inalterada.

## Executar localmente

Com Node.js instalado, na raiz do repositório:

```sh
node tools/serve.mjs
```

Abra http://127.0.0.1:3000. Para usar outra porta: `node tools/serve.mjs 3001`. Encerre com Ctrl+C. O servidor de preview só escuta na interface local e não é usado em produção.

## Estrutura

- `index.html`: conteúdo semântico, navegação, projeto e contatos.
- `style.css`: tokens visuais, componentes, layouts responsivos e redução de movimento.
- `script.js`: composição interativa, ampliação do projeto e indicação da seção na navegação.
- `img/`: imagens originais e favicon vetorial.
- `tools/serve.mjs`: preview local sem pacotes externos.

As fontes Bricolage Grotesque e Manrope são carregadas pelo Google Fonts, com Arial como alternativa. A navegação, os textos, os detalhes nativos e os contatos permanecem acessíveis sem JavaScript. A ampliação da imagem e a composição da abertura são aprimoramentos em JavaScript.

## Conteúdo e direção visual

O conceito “Entre forma e sistema” conecta Design Gráfico, desenvolvimento e automação por meio de tipografia ampla, cinza mineral, azul cobalto e uma composição vetorial de formas conectadas. A Drop Criativa é o projeto documentado no repositório; as informações profissionais, os links e o currículo têm o conteúdo anterior como fonte. Não foram adicionados cases, resultados ou tecnologias de projeto sem comprovação.

## Skill de design

`frontend-design`, do repositório oficial `anthropics/skills`, instalada apenas neste projeto em `.agents/skills/frontend-design`. Revisão fixa: `41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f`. Instruções e licença Apache 2.0 foram inspecionadas antes da cópia. Nenhum script remoto foi executado. A origem completa consta no `SOURCE.md` da skill.
