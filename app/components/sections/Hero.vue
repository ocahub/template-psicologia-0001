<script setup lang="ts">
// Abertura: selo, título com *destaque*, texto e dois botões; ao lado, a foto (opcional)
// e o cartão com a frase e os números.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const card = computed(() => p.value.quote || p.value.stats?.length || editing.value)
</script>

<template>
  <section class="p-hero">
    <span class="p-blob p-blob--a" aria-hidden="true" />
    <span class="p-blob p-blob--b" aria-hidden="true" />
    <div class="p-wrap p-hero__grid" :class="{ 'p-hero__grid--solo': !card && !p.image }">
      <div>
        <p v-if="p.badge || editing" class="p-badge"><span aria-hidden="true" /><RhText path="badge" :value="p.badge" ph="Selo" /></p>
        <TTitle tag="h1" class="p-hero__title" path="title" :value="p.title" />
        <RhText v-if="p.subtitle || editing" tag="p" class="p-hero__lead p-pre" path="subtitle" :value="p.subtitle" ph="Texto" ml />
        <div v-if="p.button || p.button2 || editing" class="p-actions">
          <TButton v-if="p.button || editing" class="p-btn p-btn--brand" :link="p.link" source="abertura"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
          <TButton v-if="p.button2 || editing" class="p-btn p-btn--line" :link="p.link2" source="abertura"><RhText path="button2" :value="p.button2" ph="Botão secundário" /></TButton>
        </div>
      </div>
      <div v-if="card || p.image" class="p-hero__side">
        <img v-if="p.image" class="p-hero__photo" :src="p.image" :alt="p.imageAlt || ''" fetchpriority="high">
        <div v-if="card" class="p-hero__card" :class="{ 'p-hero__card--over': p.image }">
          <RhText tag="p" class="p-hero__quote" path="quote" :value="p.quote" ph="Uma frase que resume o cuidado" />
          <RhText v-if="p.quoteText || editing" tag="p" class="p-hero__quote-text p-pre" path="quoteText" :value="p.quoteText" ph="Texto do cartão" ml />
          <div v-if="p.stats?.length" class="p-stats" :style="{ '--cols': Math.min(p.stats.length, 3) }">
            <div v-for="(s, i) in p.stats" :key="i">
              <RhText tag="p" class="p-stats__value" :path="`stats.${i}.value`" :value="s.value" ph="0" />
              <RhText tag="p" class="p-stats__label" :path="`stats.${i}.label`" :value="s.label" ph="Detalhe" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
