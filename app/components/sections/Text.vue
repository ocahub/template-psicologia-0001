<script setup lang="ts">
// Título e parágrafos, numa coluna de leitura.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="p-sec p-sec--tight" :class="p.tone === 'areia' ? 'p-bg-sand' : 'p-bg-white'">
    <div class="p-wrap p-narrow p-prose">
      <TTitle v-if="p.title || editing" class="p-h2" path="title" :value="p.title" />
      <RhText tag="p" class="p-pre" path="body" :value="p.body" ph="Texto" ml />
    </div>
  </section>
</template>
