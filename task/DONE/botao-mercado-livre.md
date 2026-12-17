# Task: botão "Comprar no Mercado Livre" na página de links

Contexto para o agente que vai implementar. Decisões fechadas com a Clara Torres em 17/12/2026. Não reabra o que está aqui; se algo não estiver coberto, escolha o mais simples e diga o que escolheu.

Leia antes o `BRIEF.md` na raiz do repositório `Claratorres1414/farmacia-torres-links` (privado). A página é HTML e CSS puros, sem build, publicada na Vercel a partir da `main`.

## Estado atual (main em `532ef24`)

- `index.html`: logo, frase "Peça seus medicamentos pelo WhatsApp" e uma lista `<ul class="links">` com um único botão, **"Fale conosco"**, que abre o WhatsApp (`https://wa.me/5581982675754?text=...`). A lista já foi feita para crescer: cada botão é um `<li>` com `<a class="botao">` + ícone SVG inline + texto.
- `tests/pagina.test.js`: testes com `node --test` + Playwright (iPhone 13). Rode com `npm test`.

## O que fazer

1. **Novo botão**, como segundo `<li>` da lista, **abaixo** do "Fale conosco" (o WhatsApp continua sendo o canal principal).
   - Texto: **"Comprar no Mercado Livre"**
   - Link: `https://www.mercadolivre.com.br/pagina/yhiyfkeh` (perfil da farmácia no Mercado Livre).
   - Abre na mesma aba, como o botão do WhatsApp. No celular o sistema oferece abrir o app do Mercado Livre se estiver instalado.
2. **Visual:** mesmo estilo `.botao` vermelho da marca (`#ED1C24`) com texto branco. No lugar do ícone, o **logo do Mercado Livre** (o oval amarelo com o aperto de mão), no mesmo tamanho do ícone do WhatsApp (22 px). Use o logo colorido oficial, sem alterar cores ou proporção, para continuar reconhecível sobre o vermelho. Salve em `assets/` (SVG de preferência) com `aria-hidden="true"`, para que o nome acessível do link seja só o texto.
   - O Simple Icons **não** tem o logo do Mercado Livre (só o do Mercado Pago, que é outro). Pegue o arquivo de uma fonte oficial do Mercado Livre; se não conseguir, peça o arquivo à Clara em vez de desenhar uma imitação.
3. **Frase do topo:** trocar "Peça seus medicamentos pelo WhatsApp" por **"Faça seu pedido"**, já que agora são dois canais. Trocar junto o `<meta name="description">` e o `og:description`. (A Clara não respondeu a esse ponto; é a sugestão que ficou de pé. Mencione a troca no PR para ela confirmar.)
4. **Testes** (`tests/pagina.test.js`):
   - Novo teste: o link "Comprar no Mercado Livre" aponta para a URL acima.
   - Ordem: logo, frase, "Fale conosco", "Comprar no Mercado Livre".
   - Botão novo vermelho com texto branco, com o logo carregado e cabendo na largura do celular.
   - Atualizar os testes que procuram a frase antiga.
   - Os testes do "Fale conosco" continuam passando sem mudança no link.

## Cuidados

- **Nada de "medicamentos" no botão ou na frase ligados ao Mercado Livre.** A farmácia vende lá só **suplementos e dermocosméticos**. A Anvisa está fiscalizando venda de remédios no Mercado Livre (notificação de out/2026), então o texto não deve sugerir isso.
- O link do perfil não pôde ser conferido daqui: o Mercado Livre devolve 403 para navegadores automatizados. Peça à Clara para abrir a prévia da Vercel no celular e confirmar que o botão cai no perfil certo.
- Não mexer no botão do WhatsApp, nas cores da marca, no logo da farmácia nem nos metadados de imagem (og:image, ícones).

## Entrega

- Branch nova, PR para `main` no `Claratorres1414/farmacia-torres-links`, com `npm test` passando.
- No PR: print da página no celular e a nota sobre a troca da frase do topo.

## Pronto quando

- No celular, abaixo do "Fale conosco", aparece o botão vermelho "Comprar no Mercado Livre" com o logo do Mercado Livre, e tocar nele abre o perfil `mercadolivre.com.br/pagina/yhiyfkeh`.
- A frase do topo diz "Faça seu pedido".
- Todos os testes passam.
