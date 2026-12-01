<script setup lang="ts">
// Cabeçalho fixo e translúcido: a marca, o menu (páginas do site, loja e blog), conta, sacola e o botão de destaque.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const store = useRhStore()
const { menu, editing } = useRhSite()
const company = useRhCompany()
const logo = computed(() => p.value.logoImage || store.value?.logoUrl || '')
const name = computed(() => company.text(p.value.logo) || store.value?.name || '')
const tagline = computed(() => company.text(p.value.tagline))
// Blog (00049): no menu quando o site tem post no ar.
const blog = useRhBlogInfo()
const nav = computed(() => [
  { to: '/', label: 'Início' },
  ...menu.value.map(m => ({ to: m.slug, label: m.title })),
  ...(p.value.shopLabel ? [{ to: '/loja', label: company.text(p.value.shopLabel) }] : []),
  ...(blog.enabled ? [{ to: blog.path, label: 'Blog' }] : [])
])
const route = useRoute()
const open = ref(false)
watch(() => route.fullPath, () => { open.value = false })
const active = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <header class="p-header">
    <RhText v-if="p.notice || editing" tag="p" class="p-header__notice" path="notice" :value="p.notice" ph="Faixa do topo (opcional)" />
    <div class="p-wrap p-header__row">
      <NuxtLink to="/" :aria-label="`${name}, página inicial`"><BrandMark :name="name" :tagline="tagline" :logo="logo" /></NuxtLink>
      <nav class="p-nav" aria-label="Principal">
        <NuxtLink v-for="l in nav" :key="l.to" :to="l.to" :class="{ 'p-nav--on': active(l.to) }">{{ l.label }}</NuxtLink>
        <div class="p-tools"><RhAccountButton /><RhCartButton /></div>
        <TButton v-if="p.button || editing" class="p-btn p-btn--brand p-btn--sm" :link="p.link" source="menu"><RhText path="button" :value="p.button" ph="Botão de destaque" /></TButton>
      </nav>
      <div class="p-tools p-header__mobile">
        <RhCartButton />
        <button type="button" class="p-burger" :aria-expanded="open" :aria-label="open ? 'Fechar menu' : 'Abrir menu'" @click="open = !open">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path v-if="!open" stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
    <nav v-if="open" class="p-mnav" aria-label="Principal">
      <div class="p-wrap">
        <NuxtLink v-for="l in nav" :key="l.to" :to="l.to" :class="{ 'p-nav--on': active(l.to) }">{{ l.label }}</NuxtLink>
        <NuxtLink to="/minha-conta">Minha conta</NuxtLink>
        <TButton v-if="p.button" class="p-btn p-btn--brand" :link="p.link" source="menu">{{ p.button }}</TButton>
      </div>
    </nav>
  </header>
</template>
