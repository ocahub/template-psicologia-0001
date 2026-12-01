// Template de site de psicologia 0001 "Acolher" (00062), feito a partir do site da
// FORTH Gestão em Psicologia: clínica para todas as idades, formação de psicólogos
// e saúde mental nas empresas (NR-1). Verde-água calmo, areia quente, Fraunces nos
// títulos. O conteúdo (páginas, seções, textos e imagens) a tenant edita no painel
// em Loja › Site › Editar páginas; o build lê a versão publicada no cloud-management.
// A loja (prateleira, produto, sessões com horário, carrinho, conta, checkout) vem
// do @ocahub/kit.
export default defineNuxtConfig({
  modules: ['@ocahub/kit'],
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  rhfactor: {
    storeId: process.env.RHFACTOR_STORE_ID ?? '',
    apiBase: process.env.RHFACTOR_API_BASE ?? 'http://localhost:8085',
    iamBase: process.env.RHFACTOR_IAM_BASE ?? 'http://localhost:8080',
    contractsBase: process.env.RHFACTOR_CONTRACTS_BASE ?? 'http://localhost:8082',
    paymentsBase: process.env.RHFACTOR_PAYMENTS_BASE ?? 'http://localhost:8089',
    // A inicial é do template; a prateleira do kit fica em /loja (o nome no menu, a tenant escolhe).
    pages: { shelf: '/loja' },
    siteContent: true
  },

  // Cada tipo de seção é um componente global Section{Tipo}: o kit monta a página pelo tipo.
  components: [
    { path: '~/components/sections', prefix: 'Section', global: true },
    '~/components'
  ],

  css: ['~/assets/css/template.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400..700&family=Lora:ital,wght@0,500..700;1,500&family=Nunito+Sans:opsz,wght@6..12,400..700&display=swap' }
      ]
    }
  }
})
