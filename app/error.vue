<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useHead({ title: notFound.value ? 'Página não encontrada' : 'Site indisponível' })
</script>

<template>
  <NuxtLayout>
    <section class="p-wrap p-error">
      <p class="p-error__code">{{ error.statusCode }}</p>
      <h1 class="p-title">{{ notFound ? 'Não encontramos esta página' : 'O site está indisponível no momento' }}</h1>
      <p>{{ notFound ? 'O endereço pode ter mudado. Que tal começar pelo início?' : 'Tente de novo em alguns instantes.' }}</p>
      <button type="button" class="p-btn p-btn--brand" @click="clearError({ redirect: '/' })">Voltar para o início</button>
    </section>
  </NuxtLayout>
</template>
