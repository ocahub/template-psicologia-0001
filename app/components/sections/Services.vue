<script setup lang="ts">
// Serviços: cartões com ícone, título, texto e link opcional; o título à esquerda e um texto curto à direita.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="p-sec" :class="p.tone === 'branco' ? 'p-bg-white' : 'p-bg-sand'">
    <div class="p-wrap">
      <SectionHead :p="p" side />
      <div class="p-grid" :style="{ '--cols': Math.min(p.items?.length || 1, 3) }">
        <article v-for="(it, i) in p.items" :key="i" class="p-card p-card--white p-card--lift p-svc">
          <span class="p-svc__icon"><TIcon :name="it.icon" /></span>
          <RhText tag="h3" class="p-h3" :path="`items.${i}.title`" :value="it.title" ph="Título" />
          <RhText tag="p" class="p-muted p-pre" :path="`items.${i}.text`" :value="it.text" ph="Texto" ml />
          <TButton v-if="it.linkLabel || editing" class="p-arrow" :link="it.link" source="servicos"><RhText :path="`items.${i}.linkLabel`" :value="it.linkLabel" ph="Link (opcional)" /> <span aria-hidden="true">→</span></TButton>
        </article>
      </div>
    </div>
  </section>
</template>
