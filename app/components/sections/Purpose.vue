<script setup lang="ts">
// Missão e visão (ou qualquer par de textos): cartões com etiqueta.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section class="p-sec p-bg-sand">
    <div class="p-wrap">
      <SectionHead v-if="p.title || editing" :p="p" />
      <div class="p-grid" :style="{ '--cols': Math.min(p.items?.length || 1, 3) }">
        <div v-for="(it, i) in p.items" :key="i" class="p-card p-card--white p-card--big">
          <RhText tag="span" class="p-tag" :path="`items.${i}.tag`" :value="it.tag" ph="Etiqueta" />
          <RhText tag="p" class="p-body p-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
        </div>
      </div>
    </div>
  </section>
</template>
