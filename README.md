# ORDEM Pro-Spec V4 — Landing Page de Vendas

Landing page de resposta direta para venda de camisas esportivas de alta performance (**ORDEM Pro-Spec V4**), construída com fidelidade rigorosa ao **ORDEM Design System** e estruturada na arquitetura de conversão em **8 blocos**.

---

## Estrutura do Projeto

```text
new pagina/
├── index.html          # Página principal (HTML, CSS com tokens ORDEM e JS interativo)
├── assets/
│   ├── hero-jersey.jpg # Visual principal da camisa ORDEM Pro-Spec V4
│   └── fabric-tech.jpg # Macro da malha AeroDry-3D e costura termoselada
├── tests/
│   ├── landing-structure.test.js # Validação dos 8 blocos, tokens ORDEM, CSS 360° e assets
│   └── interactive-logic.test.js # Testes unitários da lógica JS (kits, reserva e modais)
├── Template.html       # Referência base do ORDEM Design System
├── SKILL.md            # Diretrizes da arquitetura de copywriting em 8 blocos
└── README.md           # Documentação do projeto
```

---

## Arquitetura da Página (8 Blocos)

1. **01 · Hero (`#hero`):** Promessa principal, subheadline técnica, CTAs em primeira pessoa, prova social rápida, painel de telemetria (`118g`, `98.4%`, `4m12s`) e showcase da camisa com efeito de rotação 360° em 3D no hover (`3.2s ease-in-out`).
2. **02 · Reserva & Entregáveis (`#success`):** Configurador rápido (cor, tamanho `P` ao `XG` e e-mail) integrado ao painel de confirmação com código de protocolo e lista de entregáveis.
3. **03 · Diagnóstico de Campo (`#problem`):** 3 dores principais (`ERR_01` a `ERR_03`), bloco de agitação do custo oculto e pivô visual apresentando a malha AeroDry-3D.
4. **04 · Oferta Irresistível (`#offer`):** Seletor interativo de kits (*Entrada*, *Kit Duplo Pro* e *Pack Time 5x*), empilhamento de valor em 4 níveis, ancoragem de preço e atualização dinâmica de parcelas/PIX.
5. **05 · Prova Social (`#proof`):** 3 relatos verificados com comparativos objetivos de **Antes / Depois**.
6. **06 · Futuro Inevitável (`#transformation`):** Linha do tempo em 4 estágios (*Quick Win*, *Compound*, *Advantage* e *10x*).
7. **07 · Decisão Binária (`#cta-final`):** Avatar stack e CTA final de encruzilhada.
8. **08 · Rodapé (`#footer`):** Descrição institucional, modais legais (*Termos de Uso*, *Políticas de Privacidade (LGPD)*, *Trocas & Garantia 30D*) e disclaimer de mídia paga.

---

## Design System Aplicado

- **Tema:** Dark (`#05070A` fundo base, `#0A0E16` / `#161C2C` / `#1E293B` superfícies).
- **Acentos:** `#00A1FF`, `#0040FF` e gradiente `linear-gradient(135deg, #0040FF 0%, #00A1FF 47%, #D3E3FF 100%)`.
- **Estados semânticos:** `#28C840` (sucesso), `#22D3EE` (info), `#F97316` (destaque), `#FF5F57` (erro).
- **Tipografia:** `Inter` (`400`–`900`) combinada com `monospace` para tags, índices e telemetria.
- **Geometria:** Cantos retos (`0px`) nos blocos principais, divisores `1px solid rgba(255, 255, 255, 0.10)` e overlay sutil de scanlines.

---

## Como Executar Localmente

O projeto é 100% estático (sem dependências ou etapa de build).

Você pode abrir `index.html` diretamente no navegador ou servir a pasta com Node.js:

```bash
npx serve . -l 8080
```

Depois acesse `http://localhost:8080`.

---

## Testes Unitários

O projeto conta com testes unitários nativos em Node.js (`node:test` + `node:assert/strict`), sem dependências externas:

- `tests/landing-structure.test.js`: valida a presença dos 8 blocos obrigatórios, tokens de cor do ORDEM Design System, efeito 360° (`3.2s ease-in-out`) e integridade das imagens em `assets/`.
- `tests/interactive-logic.test.js`: testa em sandbox a sincronização de cor e tamanho, troca de kits com recálculo de preços, confirmação de reserva (`confirmReservation`) e abertura/fechamento dos modais.

Para executar a suíte completa:

```bash
node --test tests/*.test.js
```

---

## Deploy

Como todos os caminhos de mídia usam referências relativas (`./assets/...`), basta publicar a pasta contendo `index.html` e `assets/` na raiz de qualquer hospedagem estática:

- **Vercel / Netlify / Cloudflare Pages:** arraste a pasta do projeto ou conecte o repositório sem comando de build.
- **GitHub Pages:** publique a branch principal apontando para a raiz (`/`).
