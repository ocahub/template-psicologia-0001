<script setup lang="ts">
// Chamada, título (com *destaque*) e texto no topo de uma seção.
defineProps<{ p: Record<string, any>, center?: boolean, light?: boolean, sub?: string, side?: boolean }>()
const { editing } = useRhSite()
</script>

<template>
  <div class="p-head" :class="{ 'p-head--center': center, 'p-head--light': light, 'p-head--side': side }">
    <div>
      <RhText v-if="p.eyebrow || editing" tag="p" class="p-eyebrow" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
      <TTitle class="p-title" path="title" :value="p.title" />
    </div>
    <RhText v-if="p[sub ?? 'subtitle'] || editing" tag="p" class="p-lead p-pre" :path="sub ?? 'subtitle'" :value="p[sub ?? 'subtitle']" ph="Texto" ml />
  </div>
</template>
