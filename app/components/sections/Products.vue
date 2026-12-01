<script setup lang="ts">
// Vitrine: as sessões, cursos e produtos à venda na loja (do kit).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="p-sec" :class="p.tone === 'areia' ? 'p-bg-sand' : 'p-bg-white'">
    <div class="p-wrap">
      <SectionHead :p="p" center />
      <div class="p-showcase">
        <RhProductShowcase :kind="p.source" :count="p.count" :layout="p.layout">
          <template #empty><p v-if="editing" class="p-empty">Nenhum produto deste tipo à venda na loja. No site, esta vitrine não aparece.</p></template>
        </RhProductShowcase>
      </div>
      <div v-if="p.button || editing" class="p-center p-more"><NuxtLink to="/loja" class="p-btn p-btn--line"><RhText path="button" :value="p.button" ph="Botão para a loja" /></NuxtLink></div>
    </div>
  </section>
</template>
