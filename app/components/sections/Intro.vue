<script setup lang="ts">
// Topo das páginas internas: chamada, título, texto e botões; centralizado ou com a foto ao lado.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section class="p-intro" :class="p.tone === 'areia' ? 'p-bg-sand' : 'p-bg-white'">
    <div class="p-wrap" :class="p.image ? 'p-intro__grid' : 'p-intro__solo'">
      <div>
        <RhText v-if="p.eyebrow || editing" tag="p" class="p-eyebrow" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle tag="h1" class="p-intro__title" path="title" :value="p.title" />
        <RhText v-if="p.lead || editing" tag="p" class="p-intro__lead p-pre" path="lead" :value="p.lead" ph="Texto" ml />
        <div v-if="p.button || p.button2 || editing" class="p-actions" :class="{ 'p-actions--center': !p.image }">
          <TButton v-if="p.button || editing" class="p-btn p-btn--brand" :link="p.link" source="apresentacao"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
          <TButton v-if="p.button2 || editing" class="p-btn p-btn--line" :link="p.link2" source="apresentacao"><RhText path="button2" :value="p.button2" ph="Botão secundário" /></TButton>
        </div>
      </div>
      <img v-if="p.image" class="p-intro__photo" :src="p.image" :alt="p.imageAlt || ''" fetchpriority="high">
    </div>
  </section>
</template>
