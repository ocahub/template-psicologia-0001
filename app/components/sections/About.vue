<script setup lang="ts">
// Foto e texto: quem atende, o consultório, a abordagem. Lista de destaques opcional.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
</script>

<template>
  <section :id="p.anchor || undefined" class="p-sec" :class="p.tone === 'areia' ? 'p-bg-sand' : 'p-bg-white'">
    <div class="p-wrap p-about" :class="{ 'p-about--right': p.side === 'direita' }">
      <div class="p-about__photo"><img v-if="p.image" :src="p.image" :alt="p.imageAlt || ''" loading="lazy"></div>
      <div>
        <RhText v-if="p.eyebrow || editing" tag="p" class="p-eyebrow" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle class="p-title" path="title" :value="p.title" />
        <RhText tag="p" class="p-lead p-pre p-about__text" path="text" :value="p.text" ph="Texto" ml />
        <ul v-if="p.bullets?.length" class="p-checks">
          <li v-for="(b, i) in p.bullets" :key="i"><TIcon name="check" /><RhText :path="`bullets.${i}.label`" :value="b.label" ph="Destaque" /></li>
        </ul>
        <TButton v-if="p.button || editing" class="p-btn p-btn--brand" :link="p.link" source="sobre"><RhText path="button" :value="p.button" ph="Botão (opcional)" /></TButton>
      </div>
    </div>
  </section>
</template>
