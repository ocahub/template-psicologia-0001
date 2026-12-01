<script setup lang="ts">
// Depoimentos (com autorização de quem escreveu). Sem itens, a seção não aparece no site.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section v-if="p.items?.length || editing" class="p-sec p-bg-sand">
    <div class="p-wrap">
      <SectionHead :p="p" center />
      <p v-if="!p.items?.length" class="p-empty p-center">Sem depoimentos: no site, esta seção não aparece.</p>
      <div class="p-grid" :style="{ '--cols': Math.min(p.items?.length || 1, 3) }">
        <figure v-for="(it, i) in p.items" :key="i" class="p-card p-card--white p-testi">
          <span class="p-testi__mark" aria-hidden="true">“</span>
          <RhText tag="blockquote" class="p-pre" :path="`items.${i}.quote`" :value="it.quote" ph="Depoimento" ml />
          <figcaption><RhText tag="b" :path="`items.${i}.name`" :value="it.name" ph="Nome" /> <RhText v-if="it.detail || editing" :path="`items.${i}.detail`" :value="it.detail" ph="Detalhe" /></figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
