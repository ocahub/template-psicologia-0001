<script setup lang="ts">
// Valores numerados (01, 02...): título e texto em cartões.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section class="p-sec p-bg-white">
    <div class="p-wrap">
      <SectionHead :p="p" />
      <div class="p-grid" :style="{ '--cols': Math.min(p.items?.length || 1, 3) }">
        <div v-for="(it, i) in p.items" :key="i" class="p-card p-card--sand">
          <span class="p-num" aria-hidden="true">{{ String(Number(i) + 1).padStart(2, '0') }}</span>
          <RhText tag="h3" class="p-h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="p-muted p-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
        </div>
      </div>
    </div>
  </section>
</template>
