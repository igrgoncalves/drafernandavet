<script setup>
// Formulário de contato — novo layout. Monta a mensagem com os dados
// preenchidos e abre o WhatsApp da Dra. Fernanda.
// Com "page", vira a abertura da página /contato (título h1).
const props = defineProps({
  page: { type: Boolean, default: false }
})

const WHATSAPP_NUMBER = '5511966176405'

const form = reactive({
  name: '',
  pet: '',
  species: 'Cão',
  message: ''
})

const submitted = ref(false)

// O "required" do navegador aceita um campo só com espaços; aqui ele também
// conta como vazio, com o aviso nativo apontando o campo a preencher
const FIELD_MESSAGES = {
  'contact-name': 'Escreva o seu nome.',
  'contact-pet': 'Escreva o nome do animal.',
  'contact-message': 'Conte um pouco do que está acontecendo.'
}

const clearFieldError = (e) => e.target.setCustomValidity('')

const handleSubmit = (e) => {
  const formEl = e.target
  for (const [id, msg] of Object.entries(FIELD_MESSAGES)) {
    const field = formEl.querySelector(`#${id}`)
    field.setCustomValidity(field.value.trim() ? '' : msg)
  }
  if (!formEl.reportValidity()) return

  const text = [
    'Olá, Dra. Fernanda! Vim pelo site.',
    '',
    `*Tutor(a):* ${form.name.trim()}`,
    `*Pet:* ${form.pet.trim()} (${form.species})`,
    `*Motivo do contato:* ${form.message.trim()}`
  ].join('\n')

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

  // Abre em nova aba; se o navegador bloquear, abre na mesma aba
  // (sem 'noopener' no window.open, pois com ele o retorno é sempre null)
  const win = window.open(url, '_blank')
  if (win) win.opener = null
  else window.location.href = url

  submitted.value = true
  setTimeout(() => { submitted.value = false }, 8000)
}

const titleTag = computed(() => (props.page ? 'h1' : 'h2'))
</script>

<template>
  <section :class="['contact', { 'is-page': page }]">
    <div class="wrap contact-grid">
      <div class="contact-info">
        <component :is="titleTag" class="contact-title">Me conte o que está acontecendo.</component>
        <p class="contact-lede">
          Preencha o formulário e a mensagem chega pronta no meu WhatsApp.
          Se preferir, fale direto pelos canais abaixo.
        </p>

        <dl class="channels">
          <div>
            <dt>WhatsApp</dt>
            <dd><a :href="`https://wa.me/${WHATSAPP_NUMBER}`" target="_blank" rel="noopener">+55 11 96617-6405</a></dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd><a href="https://instagram.com/meuvinculovet" target="_blank" rel="noopener">@meuvinculovet</a></dd>
          </div>
          <div>
            <dt>Regiões</dt>
            <dd>São Paulo (Zona Leste) e Vale do Paraíba / Alto Tietê, em casa ou em clínica. Online para comportamento.</dd>
          </div>
        </dl>
      </div>

      <form class="contact-form" @submit.prevent="handleSubmit" @input="clearFieldError">
        <div class="field">
          <label for="contact-name">Seu nome</label>
          <input id="contact-name" v-model="form.name" type="text" autocomplete="name" placeholder="Ex.: Maria Silva" required />
        </div>

        <div class="field-row">
          <div class="field">
            <label for="contact-pet">Nome do animal</label>
            <input id="contact-pet" v-model="form.pet" type="text" placeholder="Ex.: Thor" required />
          </div>
          <div class="field">
            <label for="contact-species">Espécie</label>
            <select id="contact-species" v-model="form.species">
              <option value="Cão">Cão</option>
              <option value="Gato">Gato</option>
              <option value="Cavalo">Cavalo</option>
              <option value="Outro">Outro</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label for="contact-message">O que mudou na rotina dele?</label>
          <textarea id="contact-message" v-model="form.message" rows="4" placeholder="Ex.: Há duas semanas ele hesita antes de subir no sofá e ficou mais quieto." required />
        </div>

        <button type="submit" class="submit">
          <Icon name="ph:whatsapp-logo" /> Enviar pelo WhatsApp
        </button>

        <p class="form-note" role="status" aria-live="polite">
          <template v-if="submitted">O WhatsApp foi aberto com a sua mensagem. É só tocar em enviar.</template>
          <template v-else>A mensagem abre no WhatsApp para você revisar antes de enviar.</template>
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: clamp(3.5rem, 9vw, 7.5rem) 0;
  background: var(--color-bg);
}

/* Como abertura da página /contato: mais próxima do menu */
.contact.is-page {
  padding-top: clamp(3.5rem, 7vw, 6rem);
}

.contact-grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.contact-title {
  font-size: clamp(1.875rem, 3.4vw, 2.75rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--burgundy);
  max-width: 12ch;
  margin-bottom: 1.25rem;
  text-wrap: balance;
}

.is-page .contact-title {
  font-size: clamp(2.5rem, 5vw, 4.25rem);
  line-height: 1.04;
  letter-spacing: -0.035em;
  animation: fade-up 1s var(--ease-out) 0.1s both;
}

.contact-lede {
  font-size: 1.0625rem;
  max-width: 28rem;
  margin-bottom: 2.5rem;
}

/* Canais diretos: lista com linhas finas */
.channels div {
  display: grid;
  grid-template-columns: 7rem 1fr;
  gap: 1rem;
  padding: 1.1rem 0;
  border-top: 1px solid var(--line);
}

.channels div:last-child {
  border-bottom: 1px solid var(--line);
}

.channels dt {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--burgundy);
}

.channels dd {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-text);
}

.channels a {
  color: var(--burgundy);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 4px;
}

.channels a:hover {
  text-decoration-color: var(--burgundy);
}

/* ============================================================
   FORMULÁRIO
   ============================================================ */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  background: var(--color-white);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: clamp(1.5rem, 3.5vw, 2.5rem);
}

.field-row {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--burgundy);
}

input,
select,
textarea {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid rgba(114, 30, 18, 0.22);
  border-radius: 10px;
  background: var(--color-bg);
  font: inherit;
  font-size: 1rem;
  color: var(--color-text);
  transition: border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease;
}

textarea {
  resize: vertical;
  min-height: 7.5rem;
}

input::placeholder,
textarea::placeholder {
  color: #8a7a76;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--burgundy);
  background: var(--color-white);
  box-shadow: 0 0 0 3px rgba(114, 30, 18, 0.1);
}

.submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.25rem;
  padding: 0.95rem 1.5rem;
  border: none;
  border-radius: 999px;
  background: var(--burgundy);
  color: var(--color-white);
  font: inherit;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.submit:hover {
  background: var(--burgundy-deep);
}

.form-note {
  margin: 0;
  font-size: 0.875rem;
  text-align: center;
  color: var(--color-text-light);
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .is-page .contact-title {
    animation: none;
  }

  input,
  select,
  textarea,
  .submit {
    transition: none;
  }
}

@media (max-width: 1024px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-title {
    max-width: 16ch;
  }
}

@media (max-width: 680px) {
  .field-row {
    grid-template-columns: 1fr;
  }

  .channels div {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>
