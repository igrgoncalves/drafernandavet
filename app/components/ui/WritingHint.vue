<script setup>
/*
 * Frase-convite dos checklists, "escrita à mão" letra por letra.
 * Ciclo: o lápis escreve -> a frase fica parada para leitura -> a borracha apaga -> o lápis escreve de novo.
 * - Só roda com a frase visível na tela e enquanto `idle` for verdadeiro
 *   (a página desliga quando a pessoa marca algo; se estiver apagando, a frase é reescrita).
 * - O texto completo fica no HTML (SEO, leitor de tela e sem JavaScript).
 * - Um "fantasma" invisível reserva o espaço final, então nada pula enquanto escreve ou apaga.
 * - Quem pede menos movimento vê o texto pronto, sem animação.
 */
const props = defineProps({
  text: { type: String, required: true },
  idle: { type: Boolean, default: true },
  hold: { type: Number, default: 7000 } // quanto tempo a frase fica pronta antes de apagar (ms)
})

const root = ref(null)
const shown = ref(props.text.length) // no servidor, o texto já vem completo
const mode = ref('rest') // 'writing' | 'erasing' | 'rest'
let timer = null
let observer = null
let visible = false
let started = false
let pendingErase = false

const typed = computed(() => props.text.slice(0, shown.value))
const canCycle = () => visible && props.idle

function later(fn, ms) {
  clearTimeout(timer)
  timer = setTimeout(fn, ms)
}

// Escreve a partir de onde está (0 no começo; no meio, se a borracha foi interrompida)
function write(firstDelay = 250) {
  mode.value = 'writing'
  const step = () => {
    if (shown.value >= props.text.length) {
      mode.value = 'rest'
      scheduleErase()
      return
    }
    const ch = props.text[shown.value]
    shown.value++
    // ritmo de mão: espaços passam rápido, pontuação dá uma pausa, letras variam um pouco
    later(step, ch === ' ' ? 25 : /[.,!?]/.test(ch) ? 180 : 38 + Math.random() * 34)
  }
  later(step, firstDelay)
}

function erase() {
  mode.value = 'erasing'
  const step = () => {
    if (!props.idle) return write(120) // a pessoa marcou algo: a frase volta inteira
    if (shown.value <= 0) return later(() => write(), 500)
    shown.value--
    later(step, 16 + Math.random() * 10)
  }
  later(step, 200)
}

function scheduleErase() {
  pendingErase = false
  later(() => {
    if (canCycle()) erase()
    else pendingErase = true // retoma quando voltar a aparecer / desmarcar tudo
  }, props.hold)
}

function resume() {
  if (pendingErase && mode.value === 'rest' && canCycle()) scheduleErase()
}

watch(() => props.idle, resume)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!('IntersectionObserver' in window)) return
  shown.value = 0 // esconde até a frase aparecer na tela; o fantasma segura o espaço
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !started) {
      started = true
      write()
    } else if (visible) {
      resume()
    }
  }, { threshold: 0.9 })
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  observer?.disconnect()
})
</script>

<template>
  <div ref="root" :class="['writing-hint', `is-${mode}`, { idle }]">
    <span class="sr-only">{{ text }}</span>
    <!-- Reserva o tamanho final (mesmo texto + ferramenta), invisível -->
    <em class="ghost" aria-hidden="true">{{ text }}<span class="tool-slot" /></em>
    <!-- O que aparece: o trecho escrito e a ferramenta logo depois (lápis ou borracha) -->
    <em class="ink" aria-hidden="true">{{ typed }}<span class="tool">
      <Icon v-show="mode !== 'erasing'" name="ph:pencil-simple-line" class="pencil" />
      <Icon v-show="mode === 'erasing'" name="ph:eraser" class="eraser" />
    </span></em>
  </div>
</template>

<style scoped>
.writing-hint {
  position: relative;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--color-text-light);
}

.writing-hint em {
  font-style: italic;
}

.ghost {
  visibility: hidden;
}

.ink {
  position: absolute;
  inset: 0;
}

.tool-slot,
.tool {
  display: inline-block;
  width: 1.05rem;
  margin-left: 0.3rem;
  vertical-align: -0.15em;
}

.pencil,
.eraser {
  width: 1.05rem;
  height: 1.05rem;
  color: var(--rose);
}

.pencil {
  transform-origin: 20% 80%;
}

/* Escrevendo: o lápis treme de leve, como quem está traçando as letras */
.is-writing .pencil {
  animation: pencil-write 0.28s ease-in-out infinite;
}

/* Parado no fim do texto (e ninguém marcou nada): um rabisco de vez em quando */
.is-rest.idle .pencil {
  animation: pencil-scribble 3.2s ease-in-out infinite;
}

/* Apagando: a borracha esfrega para os lados */
.is-erasing .eraser {
  animation: eraser-rub 0.18s ease-in-out infinite;
}

@keyframes pencil-write {
  0%, 100% { transform: translate(0, 0) rotate(0); }
  50% { transform: translate(1px, -1.5px) rotate(-8deg); }
}

@keyframes pencil-scribble {
  0%, 55%, 100% { transform: translate(0, 0) rotate(0); }
  62% { transform: translate(2px, -1px) rotate(-10deg); }
  69% { transform: translate(-1px, 1px) rotate(6deg); }
  76% { transform: translate(2px, -1px) rotate(-8deg); }
  83% { transform: translate(0, 0) rotate(0); }
}

@keyframes eraser-rub {
  0%, 100% { transform: translateX(0) rotate(-6deg); }
  50% { transform: translateX(-2.5px) rotate(4deg); }
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .pencil,
  .eraser {
    animation: none !important;
  }
}
</style>
