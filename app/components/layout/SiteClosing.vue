<script setup>
// Faixa de fechamento das páginas do novo layout: convite discreto para o
// WhatsApp, com o formulário de contato como alternativa.
// Ilustração: uma conversa de exemplo no estilo do WhatsApp (o tutor digita,
// a Dra. responde) e uma trilha de patinhas que leva até o botão.
// As conversas são exemplos e precisam do aval da Dra. (REVISAO-COM-A-DRA.md).
const props = defineProps({
  title: { type: String, default: 'Vamos conversar sobre o seu animal?' },
  text: { type: String, default: 'Conte o que mudou na rotina dele. A partir daí, indico o melhor caminho.' },
  message: { type: String, default: 'Olá, Dra. Fernanda! Vim pelo site e gostaria de conversar sobre o meu animal.' },
  // Só estas espécies nas conversas de exemplo (ex.: ['cavalo'] na página de equinos)
  species: { type: Array, default: null }
})

const whatsapp = computed(() => 'https://wa.me/5511966176405?text=' + encodeURIComponent(props.message))

// Conversas de exemplo, uma depois da outra
const allChats = [
  { species: 'cão', ask: 'Meu cachorro parou de subir no sofá.', reply: 'Isso pode ser dor, não teimosia. Vamos avaliar?' },
  { species: 'gato', ask: 'Minha gata começou a fazer xixi fora da caixa.', reply: 'Antes de pensar em comportamento, investigo a dor. Me conta mais?' },
  { species: 'cavalo', ask: 'Meu cavalo está mancando depois do treino.', reply: 'Consigo avaliar no próprio haras. Qual dia fica bom?' }
]
const chats = props.species ? allChats.filter(c => props.species.includes(c.species)) : allChats

// Estado da conversa. Antes da animação começar (e para quem não roda
// JavaScript), mostra a primeira conversa completa.
const index = ref(0)
const typed = ref(chats[0].ask.length)
const phase = ref('reply') // 'ask' (tutor digitando) | 'dots' (Dra. digitando) | 'reply' | 'out'
const chat = computed(() => chats[index.value])
const askText = computed(() => chat.value.ask.slice(0, typed.value))

// Patinhas da trilha (no celular aparecem só as últimas, ver CSS)
const PAWS = 8

const band = ref(null)
const inView = ref(false)
let alive = true
const wait = ms => new Promise(r => setTimeout(r, ms))

const run = async () => {
  index.value = 0
  while (alive) {
    // O tutor digita a mensagem, letra por letra
    phase.value = 'ask'
    typed.value = 0
    for (let i = 1; i <= chat.value.ask.length && alive; i++) {
      typed.value = i
      await wait(38)
    }
    await wait(600)
    // A Dra. está digitando…
    phase.value = 'dots'
    await wait(1600)
    // Resposta, que fica um tempo na tela
    phase.value = 'reply'
    await wait(4200)
    // Some e começa a próxima conversa
    phase.value = 'out'
    await wait(450)
    index.value = (index.value + 1) % chats.length
  }
}

onMounted(() => {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    inView.value = true
    io.disconnect()
    run()
  }, { threshold: 0.3 })
  io.observe(band.value)
  onUnmounted(() => {
    alive = false
    io.disconnect()
  })
})
</script>

<template>
  <section ref="band" :class="['closing', { 'in-view': inView }]">
    <div class="wrap closing-grid">
      <!-- Decorativo: conversa de exemplo -->
      <div :class="['chat', { out: phase === 'out' }]" aria-hidden="true">
        <div class="msg msg-ask">
          {{ askText }}<span v-if="phase === 'ask'" class="caret" />
        </div>

        <Transition name="msg" mode="out-in">
          <div v-if="phase === 'dots'" key="dots" class="msg msg-reply">
            <span class="who">Dra. Fernanda</span>
            <span class="dots"><i /><i /><i /></span>
          </div>
          <div v-else-if="phase === 'reply' || phase === 'out'" key="reply" class="msg msg-reply">
            <span class="who">Dra. Fernanda</span>
            {{ chat.reply }}
          </div>
        </Transition>
      </div>

      <h2>{{ title }}</h2>
      <p class="closing-text">{{ text }}</p>

      <!-- Trilha de patinhas até o botão do WhatsApp -->
      <div class="trail" aria-hidden="true">
        <Icon
          v-for="i in PAWS"
          :key="i"
          name="ph:paw-print-fill"
          class="paw"
          :style="{ '--i': i - 1 }"
        />
      </div>

      <p class="closing-links">
        <a :href="whatsapp" target="_blank" rel="noopener" class="link-cta on-dark">
          Conversar no WhatsApp <Icon name="ph:arrow-up-right" />
        </a>
        <NuxtLink to="/contato" class="closing-alt">ou envie pelo formulário de contato</NuxtLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.closing {
  padding: clamp(3.5rem, 9vw, 7.5rem) 0;
  background: var(--burgundy);
  color: var(--color-bg);
  overflow: hidden;
}

/* Conversa à esquerda; título e texto à direita; na última linha,
   a trilha de patinhas atravessa até os links */
.closing-grid {
  --gap: clamp(2.5rem, 6vw, 5rem);
  display: grid;
  grid-template-columns: minmax(0, 340px) minmax(0, 720px);
  grid-template-areas:
    "chat title"
    "chat text"
    "trail links";
  justify-content: center;
  column-gap: var(--gap);
}

.chat { grid-area: chat; align-self: center; }
h2 { grid-area: title; align-self: end; }
.closing-text { grid-area: text; }
.trail { grid-area: trail; }
.closing-links { grid-area: links; }

h2 {
  color: var(--color-bg);
  font-size: clamp(2rem, 4vw, 3.25rem);
}

.closing-text {
  color: rgba(255, 250, 249, 0.82);
  font-size: 1.125rem;
  margin-bottom: 2rem;
}

.closing-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 2rem;
  margin: 0;
}

.closing-links .link-cta {
  font-size: 1.0625rem;
}

.closing-alt {
  font-size: 0.9375rem;
  color: rgba(255, 250, 249, 0.82);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.closing-alt:hover {
  color: var(--color-bg);
}

/* ============================================================
   CONVERSA DE EXEMPLO
   ============================================================ */
.chat {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.75rem;
  min-height: 13rem; /* altura fixa: as mensagens não empurram a página */
  transition: opacity 0.4s ease;
}

.chat.out {
  opacity: 0;
}

.msg {
  max-width: 85%;
  padding: 0.7rem 0.95rem;
  font-size: 0.9375rem;
  line-height: 1.45;
}

/* Mensagem do tutor: à direita, clara */
.msg-ask {
  align-self: flex-end;
  min-height: 2.6rem;
  background: var(--color-bg);
  color: var(--color-text);
  border-radius: 16px 16px 4px 16px;
  box-shadow: 0 12px 28px -14px rgba(0, 0, 0, 0.45);
}

/* Resposta da Dra.: à esquerda, em vinho mais escuro */
.msg-reply {
  align-self: flex-start;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  background: var(--burgundy-deep);
  color: var(--color-bg);
  border: 1px solid rgba(255, 250, 249, 0.12);
  border-radius: 16px 16px 16px 4px;
}

.who {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--rose-soft);
}

.caret {
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 2px;
  vertical-align: -0.12em;
  background: var(--burgundy);
  animation: caret 0.9s steps(1) infinite;
}

@keyframes caret {
  50% { opacity: 0; }
}

.dots {
  display: inline-flex;
  gap: 4px;
  padding: 0.35rem 0;
}

.dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--rose-soft);
  animation: blink 1.2s ease-in-out infinite;
}

.dots i:nth-child(2) { animation-delay: 0.2s; }
.dots i:nth-child(3) { animation-delay: 0.4s; }

@keyframes blink {
  0%, 60%, 100% { opacity: 0.3; transform: translateY(0); }
  30% { opacity: 1; transform: translateY(-2px); }
}

.msg-enter-active,
.msg-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.msg-enter-from,
.msg-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

/* ============================================================
   TRILHA DE PATINHAS
   ============================================================ */
.trail {
  display: flex;
  align-items: center;
  justify-content: space-between;
  /* atravessa o espaço entre as colunas e para logo antes do botão */
  margin-right: calc(var(--gap) * -1 + 1rem);
}

.paw {
  font-size: 1.1rem;
  color: var(--rose-soft);
  opacity: 0;
  rotate: 90deg; /* dedos apontando para a direita, rumo ao botão */
  translate: 0 calc(var(--side, 1) * 7px);
}

/* Passos alternados, como pegadas de verdade */
.paw:nth-child(odd) { --side: -1; }

/* Ao aparecer na tela: as patinhas surgem uma a uma, da esquerda para
   a direita, e depois somem na mesma ordem, em ciclo */
.in-view .paw {
  animation: step 6s ease-in-out infinite;
  animation-delay: calc(var(--i) * 0.3s);
}

@keyframes step {
  0% { opacity: 0; scale: 0.6; }
  6% { opacity: 0.85; scale: 1; }
  60% { opacity: 0.85; scale: 1; }
  75%, 100% { opacity: 0; scale: 1; }
}

/* ============================================================
   TABLET/CELULAR: conversa em cima; trilha curta ao lado do botão
   ============================================================ */
@media (max-width: 900px) {
  .closing-grid {
    grid-template-columns: auto 1fr;
    grid-template-areas:
      "chat chat"
      "title title"
      "text text"
      "trail links";
    justify-content: stretch;
    column-gap: 0.75rem;
  }

  .chat {
    max-width: 360px;
    min-height: 12rem;
    margin-bottom: 2.5rem;
  }

  .trail {
    gap: 0.35rem;
    margin-right: 0;
    align-self: start;
    height: 1.6rem; /* alinhada com a linha do "Conversar no WhatsApp" */
  }

  .paw {
    font-size: 0.85rem;
    translate: 0 calc(var(--side, 1) * 4px);
  }

  /* Só as 4 últimas patinhas */
  .paw:nth-child(-n + 4) {
    display: none;
  }

  .in-view .paw {
    animation-delay: calc((var(--i) - 4) * 0.3s);
  }
}
</style>
