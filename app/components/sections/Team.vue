<script setup lang="ts">
// Equipe: foto, nome, especialidade, registro profissional (CRP) e um texto curto.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const initials = (name?: string) => (name ?? '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]!.toUpperCase()).join('')
</script>

<template>
  <section v-if="p.items?.length || editing" :id="p.anchor || undefined" class="p-sec p-bg-white">
    <div class="p-wrap">
      <SectionHead :p="p" center />
      <div class="p-grid p-team" :style="{ '--cols': Math.min(p.items?.length || 1, 4) }">
        <article v-for="(it, i) in p.items" :key="i" class="p-card p-card--sand p-person">
          <img v-if="it.image" class="p-person__photo" :src="it.image" :alt="it.name || ''" loading="lazy">
          <span v-else class="p-person__photo p-person__initials" aria-hidden="true">{{ initials(it.name) }}</span>
          <RhText tag="h3" class="p-h3" :path="`items.${i}.name`" :value="it.name" ph="Nome" />
          <RhText tag="p" class="p-person__role" :path="`items.${i}.role`" :value="it.role" ph="Especialidade" />
          <RhText v-if="it.registry || editing" tag="p" class="p-person__reg" :path="`items.${i}.registry`" :value="it.registry" ph="CRP 00/00000" />
          <RhText v-if="it.text || editing" tag="p" class="p-muted p-pre" :path="`items.${i}.text`" :value="it.text" ph="Formação e abordagem" ml />
        </article>
      </div>
    </div>
  </section>
</template>
