<script setup lang="ts">
// Contato: e-mail, telefone/WhatsApp e Instagram (dos Contatos do site), como atende,
// o WhatsApp com assuntos prontos e uma caixa de aviso (ex.: para empresas).
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const { editing } = useRhSite()
const company = useRhCompany()
const v = computed(() => company.values.value)
const insta = computed(() => (v.value.instagram ?? '').replace('@', ''))
</script>

<template>
  <section :id="p.anchor || 'contato'" class="p-sec p-bg-white">
    <div class="p-wrap p-contact">
      <div>
        <RhText v-if="p.eyebrow || editing" tag="p" class="p-eyebrow" path="eyebrow" :value="p.eyebrow" ph="Chamada" />
        <TTitle tag="h1" class="p-intro__title" path="title" :value="p.title" />
        <RhText v-if="p.text || editing" tag="p" class="p-intro__lead p-pre" path="text" :value="p.text" ph="Texto" ml />
        <ul class="p-contact__list">
          <li v-if="v.email"><span class="p-contact__icon"><TIcon name="email" /></span><div><p class="p-contact__label">E-mail</p><a :href="`mailto:${v.email}`">{{ v.email }}</a></div></li>
          <li v-if="v.whatsapp"><span class="p-contact__icon"><TIcon name="telefone" /></span><div><p class="p-contact__label">Telefone / WhatsApp</p><RhWhatsappButton source="contato">{{ v.whatsapp }}</RhWhatsappButton></div></li>
          <li v-else-if="v.telefone"><span class="p-contact__icon"><TIcon name="telefone" /></span><div><p class="p-contact__label">Telefone</p><a :href="`tel:${v.telefone.replace(/\D/g, '')}`">{{ v.telefone }}</a></div></li>
          <li v-if="insta"><span class="p-contact__icon"><TIcon name="instagram" /></span><div><p class="p-contact__label">Instagram</p><a :href="`https://www.instagram.com/${insta}/`" target="_blank" rel="noopener">@{{ insta }}</a></div></li>
          <li v-if="p.modes || editing"><span class="p-contact__icon"><TIcon name="local" /></span><div><p class="p-contact__label">Atendimento</p><RhText tag="p" path="modes" :value="p.modes" ph="Presencial, online..." /></div></li>
          <li v-if="v.endereco"><span class="p-contact__icon"><TIcon name="casa" /></span><div><p class="p-contact__label">Endereço</p><p>{{ v.endereco }}</p></div></li>
          <li v-if="p.hours || editing"><span class="p-contact__icon"><TIcon name="relogio" /></span><div><p class="p-contact__label">Horário</p><RhText tag="p" path="hours" :value="p.hours" ph="Horário de atendimento" /></div></li>
        </ul>
        <div v-if="p.note || editing" class="p-note"><RhText tag="b" path="noteTitle" :value="p.noteTitle" ph="Destaque" /> <RhText path="note" :value="p.note" ph="Aviso (ex.: para empresas)" ml /></div>
      </div>
      <div class="p-contact__box">
        <template v-if="v.whatsapp">
          <RhText tag="h2" class="p-h2" path="boxTitle" :value="p.boxTitle" ph="Sobre o que você quer conversar?" />
          <ul class="p-topics">
            <li v-for="(it, i) in p.topics" :key="i">
              <RhWhatsappButton :message="it.message" source="contato"><RhText :path="`topics.${i}.label`" :value="it.label" ph="Assunto" /> <span aria-hidden="true">→</span></RhWhatsappButton>
            </li>
          </ul>
          <RhWhatsappButton class="p-btn p-btn--brand p-btn--block" source="contato"><WhatsIcon class="p-btn__icon" /><RhText path="button" :value="p.button" ph="Botão do WhatsApp" /></RhWhatsappButton>
        </template>
        <p v-else-if="editing" class="p-empty">Cadastre o WhatsApp em Loja › Dados da loja › Contatos do site para mostrar os assuntos.</p>
        <template v-else-if="v.email">
          <RhText tag="h2" class="p-h2" path="boxTitle" :value="p.boxTitle" ph="Sobre o que você quer conversar?" />
          <a class="p-btn p-btn--brand p-btn--block" :href="`mailto:${v.email}`">Escrever um e-mail</a>
        </template>
        <RhText v-if="p.privacy || editing" tag="p" class="p-contact__privacy" path="privacy" :value="p.privacy" ph="Frase sobre sigilo" />
      </div>
    </div>
  </section>
</template>
