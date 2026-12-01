<script setup lang="ts">
// Faixa escura de largura total: título, texto e um botão.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section class="p-band">
    <div class="p-wrap p-narrow p-center">
      <TTitle class="p-band__title" path="title" :value="p.title" />
      <RhText v-if="p.text || editing" tag="p" class="p-band__text p-pre" path="text" :value="p.text" ph="Texto" ml />
      <TButton v-if="p.button || editing" class="p-btn p-btn--white" :link="p.link" source="faixa"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
    </div>
  </section>
</template>
