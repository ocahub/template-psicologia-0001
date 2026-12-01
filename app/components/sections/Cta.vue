<script setup lang="ts">
// Chamada final: caixa arredondada na cor da marca, com título, texto e até dois botões.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section class="p-sec p-bg-white">
    <div class="p-wrap">
      <div class="p-cta">
        <span class="p-blob p-blob--c" aria-hidden="true" />
        <span class="p-blob p-blob--d" aria-hidden="true" />
        <TTitle class="p-cta__title" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="p-cta__text p-pre" path="text" :value="p.text" ph="Texto" ml />
        <div class="p-actions p-actions--center">
          <TButton class="p-btn p-btn--white" :link="p.link" source="chamada"><RhText path="button" :value="p.button" ph="Botão" /></TButton>
          <TButton v-if="p.button2 || editing" class="p-btn p-btn--ghost" :link="p.link2" source="chamada"><RhText path="button2" :value="p.button2" ph="Botão secundário" /></TButton>
        </div>
      </div>
    </div>
  </section>
</template>
