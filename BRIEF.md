# Farmácia Torres — Página de links (bio do Instagram)

Briefing para o agente que vai construir e publicar a página. Todas as decisões abaixo foram tomadas com a Clara Torres em 17/12/2026. Não reabra decisões já fechadas; se algo não estiver coberto aqui, escolha o mais simples e diga o que escolheu.

## Tasks e contextos (pasta `task/`)

As tarefas ficam na pasta `task/`, na raiz do repositório, em duas subpastas, com um arquivo `.md` por tarefa:

- `task/TODO/`: tarefas a serem executadas.
- `task/DONE/`: tarefas já executadas. Use como referência de contexto quando precisar entender o histórico de uma tarefa passada.

Antes de começar qualquer trabalho:

1. Leia este BRIEF (decisões gerais do projeto).
2. Liste a pasta `task/TODO/` e leia o arquivo da tarefa que te pediram. Se ninguém disse qual, pergunte antes de escolher. Ao concluir a tarefa, mova o arquivo para `task/DONE/`.
3. Siga o arquivo da tarefa. Onde ele contradiz este BRIEF, vale o arquivo da tarefa, por ser mais recente.

## Objetivo

Uma página de links, estilo "link na bio", para colocar na bio do Instagram da Farmácia Torres. Por enquanto ela tem **um único botão**, que leva ao WhatsApp da loja. No futuro vai crescer para uma landing page completa (serviços, horários, fotos), então o código deve ser fácil de ampliar.

## Escopo da primeira versão

- **Uma loja só** (a farmácia tem várias unidades, mas só uma entra agora).
- **Visitantes vêm da bio do Instagram**, quase todos no celular. A página precisa carregar rápido no 4G.
- **Conteúdo, de cima para baixo:**
  1. Logo da Farmácia Torres (`assets/logo.pdf`, vetor do CorelDRAW: quadrado vermelho com cálice e ramos de louro em branco e o texto "FARMÁCIA TORRES"). Converta para SVG (preferível) ou PNG nítido. O PDF é A4 paisagem com margens brancas: recorte só o quadrado vermelho.
  2. Frase: **"Peça seus medicamentos pelo WhatsApp"**
  3. Botão: **"Fale conosco"**, com o ícone do WhatsApp.
- **Link do botão:** `https://wa.me/5581982675754?text=` + a mensagem codificada em URL:
  `Olá! Vim pelo Instagram e gostaria de fazer um pedido.`
- **Fora desta versão:** endereço, horário, rodapé com dados legais, botões de Maps/ligar/avaliações/delivery/Instagram, outras lojas.

## Visual

- Fundo branco, logo no topo, botão vermelho com texto branco.
- Vermelho da marca: tire o valor exato do PDF do logo (é um vermelho vivo, próximo de `#ED1C24`).
- Layout mobile-first, centralizado, com largura máxima confortável no desktop.
- Ícone da aba (favicon) com o logo e uma imagem de prévia (Open Graph) para o link aparecer bonito quando compartilhado. Título da página: "Farmácia Torres".

## Tecnologia e publicação

- **HTML e CSS puros**, sem framework e sem etapa de build. Deixe os links num único bloco fácil de editar, pensando nos botões futuros.
- **Repositório:** privado, `farmacia-torres-links`, na conta do GitHub da Clara (`Claratorres1414`). O agente cria o repositório. Se a conta do GitHub não estiver conectada, peça para ela conectar em https://claude.ai/connect-github.
- **Hospedagem:** Vercel, na conta que a Clara **já tem**. Ela mesma importa o repositório na Vercel; mande para ela um passo a passo curto (importar repositório, publicar, ativar Web Analytics).
- **Endereço:** `farmaciatorres.vercel.app`, ou o nome mais próximo que estiver livre. Não há domínio próprio.
- **Medição:** Vercel Web Analytics (gratuito e sem cookies, então dispensa aviso de LGPD). Sem contagem por botão por enquanto.
- Quem mexe no projeto: só a Clara e o Claude, por enquanto.

## Observação regulatória (para a fase futura)

A RDC 44/2009 da Anvisa exige que o site por onde a farmácia recebe pedidos pela internet mostre razão social, CNPJ, endereço, AFE, licença sanitária, nome e CRF do farmacêutico responsável, e use domínio `.com.br`. A leitura combinada é que uma página que só leva ao WhatsApp não é o "site de pedidos", então a primeira versão sai sem rodapé. Antes de expandir para a landing page completa, a Clara vai confirmar com o farmacêutico responsável ou o CRF do estado. Referências:
- https://www.legisweb.com.br/legislacao/?id=111716
- https://goias.gov.br/saude/wp-content/uploads/sites/34/2012/02/perguntas-e-respostas-rdc-44-de-2009-farmacias-e-drogarias-2a8.pdf

## Próximos passos já combinados (não fazer agora)

- Botões: Como chegar (Google Maps), Ligar, Avaliar no Google, delivery.
- Outras unidades, cada uma com seu WhatsApp e mapa.
- Landing page completa (serviços, horários, fotos), com o rodapé legal e domínio `.com.br` se confirmados.

## Pronto quando

- A página abre no celular, mostra logo, frase e botão, e o botão abre o WhatsApp do +55 81 98267-5754 com a mensagem já digitada.
- O código está no repositório privado e a Clara tem o passo a passo da Vercel (ou a página já está publicada e o link foi enviado a ela).
