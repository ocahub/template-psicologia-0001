<script setup lang="ts">
/** Os ícones de traço do template (serviços, contatos): o nome vem do campo "Ícone" da seção. */
defineProps<{ name?: string }>()
</script>

<template>
  <svg class="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'capelo'"><path d="M12 5 2 9l10 4 10-4-10-4Z" /><path d="M6 11v4c0 1.1 2.7 2 6 2s6-.9 6-2v-4M22 9v5" /></template>
    <template v-else-if="name === 'empresa'"><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M2 21h20" /><path d="M8 8h2M8 12h2M8 16h2" /></template>
    <template v-else-if="name === 'mente'"><path d="M12 5.5a2.5 2.5 0 0 0-5 .3 2.5 2.5 0 0 0-2 4 2.5 2.5 0 0 0 1 4.5 2.5 2.5 0 0 0 4.7 1.2c.8.5 1.3.5 1.3.5V5.5ZM12 5.5a2.5 2.5 0 0 1 5 .3 2.5 2.5 0 0 1 2 4 2.5 2.5 0 0 1-1 4.5 2.5 2.5 0 0 1-4.7 1.2c-.8.5-1.3.5-1.3.5" /></template>
    <template v-else-if="name === 'maos'"><path d="M7 13.5 4.2 11a1.6 1.6 0 0 0-2.2 2.3l4.4 4.6c.6.6 1.4 1 2.3 1H15a2 2 0 0 0 2-2M12 11.5l3-3a1.6 1.6 0 0 1 2.3 2.2L14 14" /><path d="M12 4.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" /></template>
    <template v-else-if="name === 'balanca'"><path d="M12 3v18M7 21h10M6 6l-4 7a4 4 0 0 0 8 0L6 6Zm12 0-4 7a4 4 0 0 0 8 0l-4-7ZM5 6h14" /></template>
    <template v-else-if="name === 'conversa'"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" /><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" /></template>
    <template v-else-if="name === 'familia'"><circle cx="8" cy="7" r="3" /><circle cx="17" cy="9" r="2.2" /><path d="M2.5 20a5.5 5.5 0 0 1 11 0M13.5 20a3.8 3.8 0 0 1 7.5-1" /></template>
    <template v-else-if="name === 'agenda'"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17.5h2" /></template>
    <template v-else-if="name === 'escudo'"><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></template>
    <template v-else-if="name === 'online'"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><circle cx="12" cy="9.5" r="2" /><path d="M8.8 14a3.5 3.5 0 0 1 6.4 0" /></template>
    <template v-else-if="name === 'casa'"><path d="M3 11 12 4l9 7" /><path d="M5 10v10h14V10" /><path d="M12 17s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8Z" /></template>
    <template v-else-if="name === 'folha'"><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" /><path d="M5 19c3-4 6-7 10-9" /></template>
    <template v-else-if="name === 'livro'"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" /><path d="M4 19a2 2 0 0 1 2-2h13v4H6a2 2 0 0 1-2-2ZM9 7h6" /></template>
    <template v-else-if="name === 'email'"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></template>
    <template v-else-if="name === 'telefone'"><path d="M3 5c0 8.8 7.2 16 16 16l1.5-3.5-4-2-1.5 1.8a12 12 0 0 1-5.3-5.3L7.5 10.5l-2-4L3 5Z" /></template>
    <template v-else-if="name === 'local'"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></template>
    <template v-else-if="name === 'instagram'"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></template>
    <template v-else-if="name === 'relogio'"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></template>
    <template v-else-if="name === 'check'"><path d="M5 13l4 4L19 7" /></template>
    <template v-else><path d="M12 20s-7-4.4-9.3-8.6C1.2 8.6 2.6 5.5 5.6 5.1c1.9-.2 3.4.8 4.4 2.2 1-1.4 2.5-2.4 4.4-2.2 3 .4 4.4 3.5 2.9 6.3C19 15.6 12 20 12 20Z" /></template>
  </svg>
</template>
