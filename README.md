# Informativos para impressão

Modelo único de informativos (cores, fontes e layout padronizados), pronto para imprimir em A4.

## Publicar no GitHub Pages
1. Envie esta pasta para um repositório no GitHub.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Também funciona offline: basta abrir o `index.html` no navegador.

## Criar um informativo novo
Abra `dados/informativos.js`, copie um bloco existente, troque o `id` e os textos. Salve e pronto — ele aparece na página inicial.

## Mudar cores e fontes de todos de uma vez
No começo de `css/estilo.css`, em `:root`, estão as cores (`--azul`, `--amarelo`…) e as fontes. As fontes ficam na pasta `fonts/`, então não dependem de internet.

## Imprimir
Abra o informativo e clique em **Imprimir**. Escolha 1, 2, 4, 6 ou 12 cópias por folha (12 = 3 colunas × 4 linhas). No diálogo de impressão do navegador, use papel A4, margens padrão e deixe **Gráficos de plano de fundo** ligado se o navegador perguntar.

## Frente e verso
Se um informativo tem `verso:{...}` no arquivo de dados (ex.: SEPEDI), a 2ª página da impressão sai nas costas da 1ª, na mesma posição de cada via. No diálogo de impressão escolha **frente e verso** e **virar pela borda longa**.

## Ícone do site
O ícone (casa com a família) aparece na aba do navegador, nos favoritos e, ao usar **Adicionar à tela inicial**, no celular. Os arquivos ficam em `icons/`, `favicon.ico` e `manifest.json`. Se trocar o ícone, aumente o número `?v=` nos links do `index.html` e do `card.html`, porque os navegadores guardam o favicon por muito tempo.
