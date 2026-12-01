<script setup lang="ts">
// Pilares: cartões simples com título e texto (até 6), em fundo branco ou areia.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="p-sec" :class="p.tone === 'areia' ? 'p-bg-sand' : 'p-bg-white'">
    <div class="p-wrap">
      <SectionHead :p="p" />
      <div class="p-grid" :style="{ '--cols': Math.min(p.items?.length || 1, 3) }">
        <div v-for="(it, i) in p.items" :key="i" class="p-card p-card--hover" :class="p.tone === 'areia' ? 'p-card--white' : 'p-card--sand'">
          <RhText tag="h3" class="p-h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="p-muted p-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
        </div>
      </div>
    </div>
  </section>
</template>
