<script setup lang="ts">
// A marca: o logotipo (imagem) ou o quadrado com a inicial, o nome e a linha de baixo.
const props = defineProps<{ name: string, tagline?: string, logo?: string, light?: boolean }>()
const initial = computed(() => (props.name.trim()[0] ?? '').toUpperCase())
</script>

<template>
  <span class="p-brand" :class="{ 'p-brand--light': light }">
    <img v-if="logo" class="p-brand__img" :src="logo" alt="" width="44" height="44">
    <span v-else class="p-brand__mark" aria-hidden="true">{{ initial }}</span>
    <span class="p-brand__text">
      <span class="p-brand__name">{{ name }}</span>
      <span v-if="tagline" class="p-brand__tag">{{ tagline }}</span>
    </span>
  </span>
</template>
