<script setup lang="ts">
// Como funciona: passos numerados (agendar, conversar, acompanhar...).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
</script>

<template>
  <section :id="p.anchor || undefined" class="p-sec" :class="p.tone === 'branco' ? 'p-bg-white' : 'p-bg-sand'">
    <div class="p-wrap">
      <SectionHead :p="p" center />
      <ol class="p-steps" :style="{ '--cols': Math.min(p.items?.length || 1, 4) }">
        <li v-for="(it, i) in p.items" :key="i">
          <span class="p-steps__n">{{ Number(i) + 1 }}</span>
          <RhText tag="h3" class="p-h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="p-muted p-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
        </li>
      </ol>
    </div>
  </section>
</template>
