// Testes da página como o visitante a vê: abrimos index.html num navegador
// com tela de celular e verificamos o que aparece e para onde o botão leva.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, devices } = require('playwright');

const URL_PAGINA = 'file://' + path.resolve(__dirname, '..', 'index.html');

let navegador;
let page;

before(async () => {
  navegador = await chromium.launch();
  const contexto = await navegador.newContext({ ...devices['iPhone 13'] });
  page = await contexto.newPage();
  await page.goto(URL_PAGINA);
});

after(async () => {
  await navegador?.close();
});

test('o botão "Fale conosco" abre a conversa com a loja e a mensagem já digitada', async () => {
  const botao = page.getByRole('link', { name: 'Fale conosco' });
  assert.equal(
    await botao.getAttribute('href'),
    'https://wa.me/5581982675754?text=Ol%C3%A1!%20Vim%20pelo%20Instagram%20e%20gostaria%20de%20fazer%20um%20pedido.'
  );
});

test('a página se chama "Farmácia Torres" e convida a fazer um pedido', async () => {
  assert.equal(await page.title(), 'Farmácia Torres');
  assert.ok(await page.getByText('Faça seu pedido', { exact: true }).isVisible());
});

test('o botão "Comprar no Mercado Livre" leva ao perfil da farmácia no Mercado Livre', async () => {
  const botao = page.getByRole('link', { name: 'Comprar no Mercado Livre' });
  assert.equal(await botao.getAttribute('href'), 'https://www.mercadolivre.com.br/pagina/yhiyfkeh');
  assert.equal(await botao.getAttribute('target'), null, 'deve abrir na mesma aba');
});

test('os dois botões aparecem nesta ordem: "Fale conosco" e depois "Comprar no Mercado Livre"', async () => {
  const yFale = (await page.getByRole('link', { name: 'Fale conosco' }).boundingBox()).y;
  const yMeli = (await page.getByRole('link', { name: 'Comprar no Mercado Livre' }).boundingBox()).y;
  assert.ok(yFale < yMeli, 'o Mercado Livre deve ficar abaixo do Fale conosco');
});

test('o botão do Mercado Livre tem o logo oficial e o nome acessível é só o texto', async () => {
  const botao = page.getByRole('link', { name: 'Comprar no Mercado Livre' });
  const logo = botao.locator('img');
  assert.equal(await logo.count(), 1, 'falta o logo do Mercado Livre');
  assert.equal(await logo.getAttribute('aria-hidden'), 'true');
  assert.ok(await logo.evaluate((img) => img.complete && img.naturalWidth > 0), 'o logo do Mercado Livre não carregou');
  const caixa = await logo.boundingBox();
  assert.equal(Math.round(caixa.height), 22, 'o logo deve ter 22 px de altura, como o ícone do WhatsApp');
});

test('o botão do Mercado Livre é vermelho com texto branco e cabe na tela do celular', async () => {
  const botao = page.getByRole('link', { name: 'Comprar no Mercado Livre' });
  const estilo = await botao.evaluate((a) => {
    const s = getComputedStyle(a);
    return { fundo: s.backgroundColor, texto: s.color };
  });
  assert.equal(estilo.fundo, 'rgb(237, 28, 36)');
  assert.equal(estilo.texto, 'rgb(255, 255, 255)');
  const caixa = await botao.boundingBox();
  assert.ok(caixa.x >= 0 && caixa.x + caixa.width <= page.viewportSize().width, 'botão passa da largura da tela');
});

test('mostra, de cima para baixo, o logo carregado, a frase e o botão', async () => {
  const logo = page.getByRole('img', { name: 'Farmácia Torres' });
  assert.ok(await logo.evaluate((img) => img.complete && img.naturalWidth > 0), 'o logo não carregou');

  const topo = async (locator) => (await locator.boundingBox()).y;
  const yLogo = await topo(logo);
  const yFrase = await topo(page.getByText('Faça seu pedido'));
  const yBotao = await topo(page.getByRole('link', { name: 'Fale conosco' }));
  assert.ok(yLogo < yFrase && yFrase < yBotao, `ordem errada: logo ${yLogo}, frase ${yFrase}, botão ${yBotao}`);
  assert.ok(await page.getByText('Faça seu pedido', { exact: true }).isVisible());
});

test('o botão é vermelho com texto branco, da cor da marca', async () => {
  const estilo = await page.getByRole('link', { name: 'Fale conosco' }).evaluate((a) => {
    const s = getComputedStyle(a);
    return { fundo: s.backgroundColor, texto: s.color };
  });
  assert.equal(estilo.fundo, 'rgb(237, 28, 36)');
  assert.equal(estilo.texto, 'rgb(255, 255, 255)');
});

test('o botão tem ícone do WhatsApp e cabe na tela do celular', async () => {
  const botao = page.getByRole('link', { name: 'Fale conosco' });
  assert.ok(await botao.locator('svg').count() === 1, 'falta o ícone do WhatsApp');
  const caixa = await botao.boundingBox();
  const largura = page.viewportSize().width;
  assert.ok(caixa.x >= 0 && caixa.x + caixa.width <= largura, 'botão passa da largura da tela');
});

test('a página traz imagem de prévia (Open Graph) para compartilhar', async () => {
  const og = (prop) => page.locator(`meta[property="${prop}"]`).getAttribute('content');
  assert.equal(await og('og:title'), 'Farmácia Torres');
  assert.equal(await og('og:description'), 'Faça seu pedido');
  assert.match(await og('og:image'), /assets\/og\.png$/);
});

test('tem ícone para a tela inicial do iPhone (apple-touch-icon)', async () => {
  const href = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  assert.equal(href, 'assets/apple-touch-icon.png');
  assert.ok(fs.existsSync(path.resolve(__dirname, '..', href)), 'o arquivo do ícone não existe');
});

test('a descrição da página (meta description) é "Faça seu pedido"', async () => {
  assert.equal(await page.locator('meta[name="description"]').getAttribute('content'), 'Faça seu pedido');
});

test('o logo tem fundo transparente e a figura no vermelho da marca', () => {
  const svg = fs.readFileSync(path.resolve(__dirname, '..', 'assets', 'logo.svg'), 'utf8');
  const cores = new Set([...svg.matchAll(/fill="([^"]+)"/g)].map((m) => m[1].toUpperCase()));
  assert.deepEqual([...cores], ['#ED1C24'], `cores encontradas no logo: ${[...cores].join(', ')}`);
  assert.doesNotMatch(svg, /<rect\b/, 'o logo não deve ter retângulo de fundo');
});
