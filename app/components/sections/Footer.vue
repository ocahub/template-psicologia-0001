<script setup lang="ts">
// Rodapé escuro: a marca e o texto, o menu, os contatos (dos Contatos do site),
// a linha final, as preferências de cookies e o botão flutuante do WhatsApp.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const company = useRhCompany()
const { global, menu, editing } = useRhSite()
const header = computed(() => global('header')?.props ?? {})
const name = computed(() => company.text(header.value.logo) || store.value?.name || '')
const tagline = computed(() => company.text(header.value.tagline))
const logo = computed(() => header.value.logoImage || store.value?.logoUrl || '')
const v = computed(() => company.values.value)
const insta = computed(() => (v.value.instagram ?? '').replace('@', ''))
</script>

<template>
  <footer class="p-footer">
    <div class="p-wrap p-footer__grid">
      <div>
        <BrandMark :name="name" :tagline="tagline" :logo="logo" light />
        <RhText tag="p" class="p-footer__about p-pre" path="about" :value="p.about" ph="Sobre" ml />
      </div>
      <nav aria-label="Rodapé">
        <RhText tag="p" class="p-footer__title" path="navTitle" :value="p.navTitle" ph="Navegação" />
        <ul>
          <li><NuxtLink to="/">Início</NuxtLink></li>
          <li v-for="m in menu" :key="m.id"><NuxtLink :to="m.slug">{{ m.title }}</NuxtLink></li>
          <li v-if="header.shopLabel"><NuxtLink to="/loja">{{ company.text(header.shopLabel) }}</NuxtLink></li>
          <li><NuxtLink to="/minha-conta">Minha conta</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <RhText tag="p" class="p-footer__title" path="contactTitle" :value="p.contactTitle" ph="Contato" />
        <ul>
          <li v-if="v.email"><a :href="`mailto:${v.email}`">{{ v.email }}</a></li>
          <li v-if="v.whatsapp"><RhWhatsappButton source="rodape">{{ v.whatsapp }}</RhWhatsappButton></li>
          <li v-else-if="v.telefone">{{ v.telefone }}</li>
          <li v-if="insta"><a :href="`https://www.instagram.com/${insta}/`" target="_blank" rel="noopener">@{{ insta }}</a></li>
          <li v-if="v.endereco">{{ v.endereco }}</li>
          <li v-if="p.hours || editing"><RhText path="hours" :value="p.hours" ph="Como atende (opcional)" /></li>
        </ul>
      </div>
    </div>
    <div class="p-footer__bottom">
      <div class="p-wrap">
        <p>© {{ new Date().getFullYear() }} {{ name }}. Todos os direitos reservados.</p>
        <RhText v-if="p.note || editing" tag="p" path="note" :value="p.note" ph="Linha final" />
        <p class="p-footer__cookies"><RhCookiePreferences /></p>
      </div>
    </div>
    <RhWhatsappButton v-if="p.floating !== 'nao' && v.whatsapp && !editing" class="p-float" source="flutuante" :message="p.floatingMessage">
      <WhatsIcon /><span>{{ p.floatingLabel || 'Fale no WhatsApp' }}</span>
    </RhWhatsappButton>
  </footer>
</template>
