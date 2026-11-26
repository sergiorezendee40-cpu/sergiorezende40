const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const INDEX_PATH = path.resolve(__dirname, '..', 'index.html');
const html = fs.readFileSync(INDEX_PATH, 'utf8');

function extractInlineScript(sourceHtml) {
  const match = sourceHtml.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Bloco <script> não encontrado em index.html');
  return match[1];
}

function createDomSandbox() {
  const elements = new Map();

  function makeClassList(initial = []) {
    const set = new Set(initial);
    return {
      add: (...cls) => cls.forEach(c => set.add(c)),
      remove: (...cls) => cls.forEach(c => set.delete(c)),
      contains: (c) => set.has(c)
    };
  }

  function makeElement(id, dataset = {}, initialClasses = []) {
    const listeners = {};
    return {
      id,
      dataset,
      value: '',
      textContent: '',
      innerHTML: '',
      classList: makeClassList(initialClasses),
      addEventListener: (event, fn) => {
        listeners[event] = listeners[event] || [];
        listeners[event].push(fn);
      },
      trigger: (event, eventObj = {}) => {
        for (const fn of listeners[event] || []) {
          fn({ target: { id }, ...eventObj });
        }
      }
    };
  }

  const requiredIds = [
    'selectedSpecText',
    'offerSizeEcho',
    'offerColorEcho',
    'offerTotalAnchor',
    'offerDiscountBadge',
    'offerInstallment',
    'offerPix',
    'stackItem2Title',
    'stackItem2Desc',
    'stackItem2Val',
    'lockEmail',
    'successPanel',
    'successKicker',
    'successHeadline',
    'reservationCode',
    'modalTitle',
    'modalBody',
    'modalBackdrop',
    'chkName',
    'toast'
  ];

  for (const id of requiredIds) {
    elements.set(id, makeElement(id));
  }

  const colorChips = [
    makeElement('c1', { color: 'Obsidian Cobalt' }, ['spec-chip', 'active']),
    makeElement('c2', { color: 'Stealth Graphite' }, ['spec-chip']),
    makeElement('c3', { color: 'Arctic Cyan' }, ['spec-chip'])
  ];

  const sizeChips = [
    makeElement('s1', { size: 'P' }, ['spec-chip']),
    makeElement('s2', { size: 'M' }, ['spec-chip', 'active']),
    makeElement('s3', { size: 'G' }, ['spec-chip'])
  ];

  const kitTabs = [
    makeElement('k1', { kit: 'solo' }, ['kit-tab']),
    makeElement('k2', { kit: 'duplo' }, ['kit-tab', 'active']),
    makeElement('k3', { kit: 'time' }, ['kit-tab'])
  ];

  const document = {
    getElementById: (id) => elements.get(id) || null,
    querySelectorAll: (selector) => {
      if (selector === '#colorChips .spec-chip') return colorChips;
      if (selector === '#sizeChips .spec-chip') return sizeChips;
      if (selector === '#kitTabs .kit-tab') return kitTabs;
      return [];
    },
    addEventListener: () => {}
  };

  const context = {
    document,
    window: {},
    setTimeout: () => 1,
    clearTimeout: () => {},
    Math
  };

  vm.createContext(context);
  vm.runInContext(extractInlineScript(html), context);

  return { context, elements, colorChips, sizeChips, kitTabs };
}

test('selecionar cor e tamanho sincroniza o bloco de reserva e o resumo da oferta', () => {
  const { elements, colorChips, sizeChips } = createDomSandbox();

  colorChips[1].trigger('click'); // Stealth Graphite
  sizeChips[2].trigger('click'); // G

  assert.equal(elements.get('selectedSpecText').textContent, 'Stealth Graphite · Tam G');
  assert.equal(elements.get('offerColorEcho').textContent, 'Stealth Graphite');
  assert.equal(elements.get('offerSizeEcho').textContent, 'G');
  assert.ok(colorChips[1].classList.contains('active'));
  assert.ok(!colorChips[0].classList.contains('active'));
  assert.ok(sizeChips[2].classList.contains('active'));
});

test('trocar de kit atualiza ancoragem, parcelas e valor no PIX', () => {
  const { elements, kitTabs } = createDomSandbox();

  kitTabs[2].trigger('click'); // Pack Time 5x

  assert.equal(elements.get('offerTotalAnchor').textContent, 'R$ 1.890,00');
  assert.match(elements.get('offerInstallment').innerHTML, /R\$ 54,70/);
  assert.match(elements.get('offerPix').textContent, /R\$ 547,00/);
  assert.match(elements.get('stackItem2Title').textContent, /4 Camisas Extras/);

  kitTabs[0].trigger('click'); // Solo
  assert.equal(elements.get('offerTotalAnchor').textContent, 'R$ 368,00');
  assert.match(elements.get('offerPix').textContent, /R\$ 147,00/);
});

test('confirmReservation ativa estado confirmado com protocolo e e-mail vinculado', () => {
  const { context, elements } = createDomSandbox();

  elements.get('lockEmail').value = 'atleta@ordem.com';
  context.confirmReservation();

  assert.ok(elements.get('successPanel').classList.contains('confirmed'));
  assert.match(elements.get('successKicker').textContent, /RESERVA CONFIRMADA \/\/ PROTOCOLO ORD-\d{6}/);
  assert.equal(elements.get('reservationCode').textContent, 'VINCULADO A: atleta@ordem.com');
});

test('modais de checkout e páginas legais abrem e fecham corretamente', () => {
  const { context, elements } = createDomSandbox();

  context.openLegalModal('garantia');
  assert.ok(elements.get('modalBackdrop').classList.contains('open'));
  assert.match(elements.get('modalTitle').textContent, /GARANTIA BLINDADA 30 DIAS/);

  context.closeModal();
  assert.ok(!elements.get('modalBackdrop').classList.contains('open'));

  context.openCheckoutModal();
  assert.ok(elements.get('modalBackdrop').classList.contains('open'));
  assert.match(elements.get('modalTitle').textContent, /FINALIZAR PEDIDO/);

  elements.get('chkName').value = 'Rafael Mendes';
  context.completeCheckoutDemo();
  assert.match(elements.get('modalBody').innerHTML, /Rafael Mendes/);
  assert.ok(elements.get('successPanel').classList.contains('confirmed'));
});
