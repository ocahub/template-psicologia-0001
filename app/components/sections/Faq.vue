<script setup lang="ts">
// Perguntas frequentes: título à esquerda (com convite para o WhatsApp) e as perguntas à direita.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
</script>

<template>
  <section :id="p.anchor || undefined" class="p-sec" :class="p.tone === 'areia' ? 'p-bg-sand' : 'p-bg-white'">
    <div class="p-wrap p-faq">
      <div>
        <RhText v-if="p.eyebrow || editing" tag="p" class="p-eyebrow" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle class="p-title" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="p-lead p-pre" path="text" :value="p.text" ph="Texto" ml />
        <RhWhatsappButton v-if="(p.whatsapp && company.values.value.whatsapp) || editing" class="p-arrow" source="perguntas"><RhText path="whatsapp" :value="p.whatsapp" ph="Convite para o WhatsApp" /> <span aria-hidden="true">→</span></RhWhatsappButton>
      </div>
      <div class="p-faq__list">
        <details v-for="(it, i) in p.items" :key="i" class="p-faq__item" :open="editing">
          <summary><RhText :path="`items.${i}.q`" :value="it.q" ph="Pergunta" /><span class="p-faq__plus" aria-hidden="true">+</span></summary>
          <RhText tag="p" class="p-muted p-pre" :path="`items.${i}.a`" :value="it.a" ph="Resposta" ml />
        </details>
      </div>
    </div>
  </section>
</template>
