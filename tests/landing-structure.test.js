const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT_DIR, 'index.html');
const html = fs.readFileSync(INDEX_PATH, 'utf8');

test('index.html existe e não está vazio', () => {
  assert.ok(fs.existsSync(INDEX_PATH), 'index.html deve existir na raiz do projeto');
  assert.ok(html.length > 1000, 'index.html deve conter conteúdo completo');
});

test('contém todos os 8 blocos obrigatórios da arquitetura de copy', () => {
  const requiredSections = [
    'id="hero"',
    'id="success"',
    'id="problem"',
    'id="offer"',
    'id="proof"',
    'id="transformation"',
    'id="cta-final"',
    'id="footer"'
  ];

  for (const marker of requiredSections) {
    assert.ok(html.includes(marker), `Bloco obrigatório ausente: ${marker}`);
  }
});

test('respeita rigorosamente os tokens de cor do ORDEM Design System', () => {
  const requiredTokens = [
    '--color-bg: #05070A;',
    '--color-surface: #0A0E16;',
    '--color-surface-2: #161C2C;',
    '--color-surface-3: #1E293B;',
    '--color-text: #D3E3FF;',
    '--color-text-muted: #8AA3C6;',
    '--color-accent: #00A1FF;',
    '--color-accent-dark: #0040FF;',
    '--color-success: #28C840;',
    '--color-info: #22D3EE;',
    '--color-error: #FF5F57;'
  ];

  for (const token of requiredTokens) {
    assert.ok(html.includes(token), `Token de design system ausente: ${token}`);
  }
});

test('efeito de giro 360 graus está configurado com transição suave de 3.2s', () => {
  assert.match(html, /\.hero-img-wrap:hover\s+img\s*\{[^}]*rotateY\(360deg\)/);
  assert.match(html, /transition:\s*transform\s+3\.2s\s+ease-in-out;/);
});

test('imagens referenciadas em ./assets existem e possuem tamanho válido', () => {
  const assetRefs = ['./assets/hero-jersey.jpg', './assets/fabric-tech.jpg'];

  for (const ref of assetRefs) {
    assert.ok(html.includes(ref), `Referência de imagem ausente no HTML: ${ref}`);
    const fullPath = path.join(ROOT_DIR, ref.replace('./', ''));
    assert.ok(fs.existsSync(fullPath), `Arquivo de imagem não encontrado: ${fullPath}`);
    const stat = fs.statSync(fullPath);
    assert.ok(stat.size > 10000, `Arquivo de imagem parece corrompido ou vazio: ${fullPath}`);
  }
});
