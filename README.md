# template-psicologia-0001 · Acolher

Template de site de psicologia da plataforma (atividade 00062), feito a partir do site da
FORTH Gestão em Psicologia: clínica para todas as idades, cursos e supervisão para
psicólogos e saúde mental nas empresas (NR-1). Fundo areia, faixas brancas, verde-água nos
botões e ícones, cartões arredondados, manchas de luz desfocadas na abertura e na chamada
final, rodapé escuro. Títulos em Fraunces, texto em Inter (ou Lora + Nunito Sans).

Para clínicas e consultórios que **vendem** (sessões com horário, cursos, planos): o
`template.json` pede `sales:CreateProduct`. A tenant escolhe o template em **Loja › Site** e
monta as páginas em **Editar páginas**.

## Como funciona

- **`template.json`**: o contrato com o painel e o cloud-management: as seções (campos,
  grupo, globais), as aparências (4 paletas, 2 pares de fontes), o conteúdo padrão de cada
  seção e as páginas prontas (Início, Sobre, Contato). Os textos padrão são genéricos.
- **`app/components/sections/`**: um componente por tipo de seção (`hero` → `SectionHero`):
  abertura com cartão e números, topo de página, pilares, serviços com ícone, vitrine da
  loja, missão e visão, valores numerados, como funciona, foto e texto, equipe (com CRP),
  depoimentos, faixa escura, perguntas, contato (assuntos prontos no WhatsApp), chamada
  final, texto, cabeçalho e rodapé (com o botão flutuante do WhatsApp).
- **Títulos**: o que estiver entre `*asteriscos*` sai na cor de destaque.
- **O que é dinâmico vem do `@ocahub/kit`**: vitrine, sessões com horário, conta, sacola,
  checkout, WhatsApp da loja, blog e as páginas da loja.
- **Variáveis da empresa** nos textos: `{empresa}`, `{whatsapp}`, `{telefone}`, `{email}`,
  `{endereco}`, `{registro}` e `{instagram}` (Loja › Dados da loja › Contatos do site).
- **Botões**: o link é uma página do site (`/loja`, `/sobre#equipe`), outro site
  (`https://...`) ou, vazio, o WhatsApp da loja.

## Versão nova

Mude o `template.json` (e a `version`), faça o push e, no painel, **Plataforma ›
Templates de site › Ler template.json**. Seção nova: o componente em
`app/components/sections/` e a entrada em `sections` e `sectionDefaults`.

## Desenvolvimento

`npm run dev` (porta 3026). O robô `release-check/tests-dev/hml-forth.spec.ts` publica a
Forth Psicologia (HML) neste template.
