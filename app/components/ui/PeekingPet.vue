<script setup>
// Bichinho que espia pela lateral da tela, de vez em quando.
// 1. Primeiro aparecem as patinhas, segurando a borda;
// 2. depois a cabeça desliza para fora;
// 3. enquanto espia, os olhos (e a cabeça, de leve) acompanham o mouse.
//    Sem mouse (celular) ou com o mouse parado, ele olha para lados aleatórios;
// 4. ele sai deslizando: primeiro a cabeça, por último as patinhas.
// Se a pessoa passar o mouse por cima ou tocar nele, ele se esconde na hora.
// O movimento roda sempre (inclusive com "reduzir movimento" no sistema), a
// pedido: é curto, raro e some sozinho.
//
// Para continuar sendo surpresa, as regras são:
// - na home: aparece sempre na primeira rolada, uma vez por visita (ver HOME_SCROLL);
// - nas demais: chance de CHANCE por página visitada;
// - aparece depois de alguns segundos na página (entre MIN_DELAY e MAX_DELAY);
// - no máximo uma vez por página e com intervalo mínimo de COOLDOWN entre aparições;
// - só com a aba aberta (se a pessoa trocou de aba, espera ela voltar).
// Para testar, abra qualquer página com "?espiar" no endereço: ele aparece em 1,5 s
// ("?espiar=cavalo", "=gato" ou "=cachorro" escolhe o bicho).
const CHANCE = 0.35
const MIN_DELAY = 8000
const MAX_DELAY = 18000
const COOLDOWN = 90 * 1000
const LOOK_TIME = 7500
const PET_TIME = 1900 // duração da reação ao carinho antes de ir embora
const STORAGE_KEY = 'espiada'

const route = useRoute()

const root = ref(null)
const visible = ref(false)
// 'hidden' | 'paws' (só as patinhas) | 'look' (cabeça para fora) | 'out' (saindo)
const phase = ref('hidden')
const side = ref('left')
const kind = ref('dog')
const top = ref('45%')

// Para onde os olhos apontam (em unidades do desenho) e inclinação da cabeça
const eye = reactive({ x: 0, y: 0 })
const tilt = ref(0)
// Expressão: 'neutral' | 'smile' (sorrisinho) | 'pet' (recebendo carinho)
const mood = ref('neutral')
const winking = ref(false)

let timers = []
const later = (fn, ms) => timers.push(setTimeout(fn, ms))
const clearAll = () => {
  timers.forEach(clearTimeout)
  timers = []
}

// ---------- Olhar ----------
let pointer = null // última posição conhecida do mouse
let eyeCenter = null // centro dos olhos na tela, medido quando a cabeça termina de sair
let randomTimer = null

const aim = (dx, dy) => {
  const dist = Math.hypot(dx, dy) || 1
  const k = Math.min(1, dist / 260) // perto do bicho, o olhar se move menos
  let x = (dx / dist) * k * 6
  const y = (dy / dist) * k * 4.5
  // Do lado direito o desenho é espelhado: o eixo x se inverte
  if (side.value === 'right') x = -x
  eye.x = x
  eye.y = y
  tilt.value = (dy / dist) * k * 10
}

const lookAtPointer = () => {
  if (!pointer || !eyeCenter) return
  aim(pointer.x - eyeCenter.x, pointer.y - eyeCenter.y)
}

const lookRandom = () => {
  const angle = Math.random() * Math.PI * 2
  const reach = 120 + Math.random() * 200
  aim(Math.cos(angle) * reach, Math.sin(angle) * reach)
  randomTimer = setTimeout(lookRandom, 900 + Math.random() * 700)
}

const stopRandom = () => {
  clearTimeout(randomTimer)
  randomTimer = null
}

const onPointerMove = (e) => {
  if (e.pointerType !== 'mouse') return
  pointer = { x: e.clientX, y: e.clientY }
  if (phase.value !== 'look' || mood.value === 'pet') return
  stopRandom() // o mouse mexeu: passa a segui-lo
  lookAtPointer()
}

const startLooking = () => {
  const eyes = root.value?.querySelector('.eyes')
  if (eyes) {
    const r = eyes.getBoundingClientRect()
    eyeCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  }
  if (pointer) lookAtPointer()
  else lookRandom()
  // Depois de um tempo olhando: sorrisinho e, em seguida, uma piscadinha
  later(() => { mood.value = 'smile' }, 1800)
  later(() => { winking.value = true }, 3200)
  later(() => { winking.value = false }, 3600)
}

// Mouse por cima (ou toque no celular): recebe o carinho e depois vai embora
const pet = () => {
  if (phase.value !== 'look') return leave() // cabeça ainda não saiu: só se esconde
  if (mood.value === 'pet') return
  clearAll()
  stopRandom()
  winking.value = false
  mood.value = 'pet'
  eye.x = 0
  eye.y = 0
  tilt.value = 0
  later(leave, PET_TIME)
}

// ---------- Entrada e saída ----------
const leave = () => {
  if (phase.value === 'out' || phase.value === 'hidden') return
  clearAll()
  stopRandom()
  phase.value = 'out'
  later(() => {
    visible.value = false
    phase.value = 'hidden'
  }, 1000)
}

const peek = () => {
  // Aba em segundo plano: tenta de novo quando a pessoa voltar
  if (document.hidden) {
    document.addEventListener('visibilitychange', () => later(peek, 1500), { once: true })
    return
  }
  sessionStorage.setItem(STORAGE_KEY, String(Date.now()))
  // Páginas com o sumário lateral (home, telas largas): espia só pela esquerda,
  // para não cobrir o sumário
  const guide = document.querySelector('.guide')
  const guideShown = guide && getComputedStyle(guide).display !== 'none'
  side.value = guideShown || Math.random() < 0.5 ? 'left' : 'right'
  // Sorteia o bicho; para testar um específico: ?espiar=cachorro | gato | cavalo
  const forced = { cachorro: 'dog', gato: 'cat', cavalo: 'horse' }[route.query.espiar]
  kind.value = forced || ['dog', 'cat', 'horse'][Math.floor(Math.random() * 3)]
  top.value = `${Math.round(28 + Math.random() * 38)}%` // entre 28% e 66% da altura
  eye.x = 0
  eye.y = 0
  tilt.value = 0
  mood.value = 'neutral'
  winking.value = false
  eyeCenter = null
  visible.value = true
  phase.value = 'hidden'
  // Dois quadros para o navegador desenhar a posição escondida antes de animar
  requestAnimationFrame(() => requestAnimationFrame(() => { phase.value = 'paws' }))
  later(() => { phase.value = 'look' }, 750) // patinhas no lugar: a cabeça sai
  later(startLooking, 750 + 900) // cabeça para fora: começa a olhar
  later(leave, 750 + 900 + LOOK_TIME)
}

// Home: aparece logo na primeira rolada (quando a pessoa já desceu um pouco),
// para chamar a atenção cedo. Garantido uma vez por visita ao site.
const HOME_KEY = 'espiada-home'
const HOME_SCROLL = 300 // px rolados até ele aparecer
let stopHomeWatch = null

const watchHomeScroll = () => {
  const onScroll = () => {
    if (window.scrollY < HOME_SCROLL) return
    stopHomeWatch?.()
    sessionStorage.setItem(HOME_KEY, '1')
    later(peek, 600)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  stopHomeWatch = () => {
    window.removeEventListener('scroll', onScroll)
    stopHomeWatch = null
  }
}

const schedule = () => {
  clearAll()
  stopRandom()
  stopHomeWatch?.()
  visible.value = false
  phase.value = 'hidden'
  if (route.path.startsWith('/links')) return

  if ('espiar' in route.query) {
    later(peek, 1500)
    return
  }

  if (route.path === '/' && !sessionStorage.getItem(HOME_KEY)) {
    watchHomeScroll()
    return
  }
  const last = Number(sessionStorage.getItem(STORAGE_KEY) || 0)
  if (Date.now() - last < COOLDOWN) return
  if (Math.random() > CHANCE) return
  later(peek, MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY))
}

onMounted(() => {
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  schedule()
})
watch(() => route.path, schedule)
onUnmounted(() => {
  window.removeEventListener('pointermove', onPointerMove)
  stopHomeWatch?.()
  clearAll()
  stopRandom()
})
</script>

<template>
  <div
    v-if="visible"
    ref="root"
    :class="['peek', side, kind, phase, mood, { wink: winking }]"
    :style="{ top }"
    aria-hidden="true"
    @mouseenter="pet"
    @click="pet"
  >
    <!-- Desenhado com a borda da tela em x = 0: o que fica à esquerda é cortado -->
    <svg viewBox="0 0 80 170" class="peek-svg">
      <!-- Cabeça: o grupo de fora desliza; o do meio guarda a posição e a
           inclinação de quem espia (parte fica atrás da borda); o de dentro
           acompanha o olhar. Animação (CSS) e posição (atributo) ficam em grupos
           separados, senão o navegador descarta o atributo. -->
      <g class="head-slide">
        <!-- O cavalo (cabeça comprida) fica um pouco mais à mostra e menos inclinado -->
        <g :transform="kind === 'horse' ? 'translate(-8 -6) rotate(9 30 86)' : 'translate(-18 0) rotate(16 30 86)'">
          <g class="nuzzle">
          <g class="head" :style="{ rotate: `${tilt}deg` }">
            <!-- Cachorro: orelhas caídas -->
            <template v-if="kind === 'dog'">
              <ellipse cx="2" cy="70" rx="13" ry="26" transform="rotate(20 2 70)" class="ear" />
              <ellipse cx="62" cy="70" rx="13" ry="26" transform="rotate(-20 62 70)" class="ear" />
            </template>
            <!-- Cavalo: orelhas em pé, compridas -->
            <template v-else-if="kind === 'horse'">
              <ellipse cx="16" cy="44" rx="6" ry="15" transform="rotate(-14 16 44)" class="ear" />
              <ellipse cx="48" cy="44" rx="6" ry="15" transform="rotate(14 48 44)" class="ear" />
              <ellipse cx="16" cy="46" rx="2.6" ry="9" transform="rotate(-14 16 46)" class="ear-in" />
              <ellipse cx="48" cy="46" rx="2.6" ry="9" transform="rotate(14 48 46)" class="ear-in" />
            </template>
            <!-- Gato: orelhas pontudas -->
            <template v-else>
              <path d="M4 66 L8 30 L32 54 Z" class="ear" />
              <path d="M60 66 L56 30 L32 54 Z" class="ear" />
              <path d="M10 60 L12 40 L26 54 Z" class="ear-in" />
              <path d="M54 60 L52 40 L38 54 Z" class="ear-in" />
            </template>

            <template v-if="kind === 'horse'">
              <path d="M7 70 C7 46 57 46 57 70 L53 120 C51 138 13 138 11 120 Z" class="face" />
              <path d="M29 58 C31 54 35 54 36 58 L35 104 L30 104 Z" class="blaze" />
              <ellipse cx="32" cy="123" rx="19" ry="13" class="muzzle" />
              <path d="M18 56 C22 42 30 46 32 52 C34 44 44 44 46 56 C40 52 36 60 32 58 C28 62 22 54 18 56 Z" class="mane" />
            </template>
            <template v-else>
              <circle cx="32" cy="86" r="34" class="face" />
              <ellipse cx="34" cy="100" rx="16" ry="11" class="muzzle" />
            </template>

            <!-- Bochechas coradas (no sorrisinho e no carinho) -->
            <ellipse cx="13" cy="94" rx="5.5" ry="3.5" class="blush" />
            <ellipse cx="54" cy="94" rx="5.5" ry="3.5" class="blush" />

            <!-- Olhos: seguem o mouse, piscam; no carinho, fecham felizes (^ ^) -->
            <g v-if="mood !== 'pet'" class="eyes" :style="{ translate: `${eye.x}px ${eye.y}px` }">
              <ellipse cx="22" cy="80" rx="4.5" ry="5.5" class="eye" />
              <circle cx="23.5" cy="78" r="1.4" class="shine" />
              <g class="eye-r">
                <ellipse cx="46" cy="80" rx="4.5" ry="5.5" class="eye" />
                <circle cx="47.5" cy="78" r="1.4" class="shine" />
              </g>
            </g>
            <g v-else class="eyes-happy">
              <path d="M17 82 q5 -7 10 0" class="happy" />
              <path d="M41 82 q5 -7 10 0" class="happy" />
            </g>

            <ellipse v-if="kind === 'dog'" cx="35" cy="94" rx="6" ry="4.5" class="nose" />
            <template v-else-if="kind === 'horse'">
              <ellipse cx="25" cy="120" rx="2.6" ry="3.6" class="nose" />
              <ellipse cx="39" cy="120" rx="2.6" ry="3.6" class="nose" />
            </template>
            <template v-else>
              <path d="M31 92 h8 l-4 5 Z" class="nose-cat" />
              <path d="M44 98 h16 M44 102 l15 4 M24 98 h-16 M24 102 l-15 4" class="whisker" />
            </template>
            <!-- Boca: neutra, sorrisinho ou sorrisão (carinho).
                 No cavalo fica mais embaixo, no fim do focinho -->
            <g :transform="kind === 'horse' ? 'translate(-3 27)' : undefined">
              <path v-if="mood === 'pet'" d="M27 100 q8 11 16 0 z" class="mouth-open" />
              <path v-else-if="mood === 'smile'" d="M28 100 q7 7 14 0" class="mouth" />
              <path v-else d="M30 101 q5 5 10 0" class="mouth" />
            </g>
          </g>
          </g>

          <!-- Coraçõezinhos que sobem durante o carinho -->
          <g v-if="mood === 'pet'" class="hearts">
            <!-- Posição no atributo do grupo; a animação (CSS) fica no coração -->
            <g transform="translate(50 42)">
              <path d="M0 3 C0 -1 -5 -1 -5 3 C-5 6 0 9 0 11 C0 9 5 6 5 3 C5 -1 0 -1 0 3 Z" class="heart h1" />
            </g>
            <g transform="translate(34 46) scale(0.75)">
              <path d="M0 3 C0 -1 -5 -1 -5 3 C-5 6 0 9 0 11 C0 9 5 6 5 3 C5 -1 0 -1 0 3 Z" class="heart h2" />
            </g>
          </g>
        </g>
      </g>

      <!-- Patinhas segurando a borda, na frente da cabeça (acima e abaixo) -->
      <g>
        <g class="paw-slide">
          <g :transform="kind === 'horse' ? 'translate(5 22)' : 'translate(5 42)'">
            <ellipse rx="11" ry="9" class="paw" />
            <path d="M3 -4h7M3 0h8M3 4h7" class="toe" />
          </g>
        </g>
        <g class="paw-slide second">
          <g :transform="kind === 'horse' ? 'translate(5 152)' : 'translate(5 134)'">
            <ellipse rx="11" ry="9" class="paw" />
            <path d="M3 -4h7M3 0h8M3 4h7" class="toe" />
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.peek {
  --w: 110px;
  --ease-in: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-out: cubic-bezier(0.7, 0, 0.84, 0);
  position: fixed;
  z-index: 900; /* abaixo do menu e do botão do WhatsApp */
  left: 0;
  width: var(--w);
  translate: 0 -50%;
  cursor: pointer;
  filter: drop-shadow(0 10px 18px rgba(77, 19, 10, 0.18));
}

/* Lado direito: o mesmo desenho, espelhado */
.peek.right {
  left: auto;
  right: 0;
  scale: -1 1;
}

.peek-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: hidden; /* o que passa da borda (x < 0) fica escondido */
}

/* ============================================================
   ENTRADA E SAÍDA (deslizando, nunca sumindo)
   Escondido = deslocado para trás da borda da tela.
   ============================================================ */
.paw-slide {
  translate: -28px 0;
  transition: translate 0.45s var(--ease-in);
}

/* A segunda patinha chega um instante depois, como quem se apoia */
.paw-slide.second {
  transition-delay: 0.12s;
}

.head-slide {
  translate: -90px 0;
  transition: translate 0.9s var(--ease-in);
}

/* 1º as patinhas… */
.peek.paws .paw-slide,
.peek.look .paw-slide {
  translate: 0 0;
}

/* …depois a cabeça */
.look .head-slide {
  translate: 0 0;
}

/* Saída: a cabeça se recolhe e, por último, as patinhas */
.out .head-slide {
  transition: translate 0.5s var(--ease-out);
}

.out .paw-slide {
  transition: translate 0.35s var(--ease-out) 0.4s;
}

.out .paw-slide.second {
  transition-delay: 0.5s;
}

/* ============================================================
   CORES (paleta do site)
   ============================================================ */
.dog .face { fill: #dc9f89; }
.dog .ear { fill: #b97462; }
.dog .paw { fill: #dc9f89; }
.cat .face { fill: #b97462; }
.cat .ear { fill: #b97462; }
.cat .paw { fill: #b97462; }
.paw { stroke: rgba(77, 19, 10, 0.28); stroke-width: 1.2; }
.horse .face { fill: #9c5646; }
.horse .ear { fill: #9c5646; }
.horse .ear-in { fill: #dc9f89; }
.horse .blaze { fill: #f7e1d8; }
.horse .muzzle { fill: #e9c3b4; }
.horse .mane { fill: #4d130a; }
.horse .paw { fill: #5e2a1f; } /* cascos */
.horse .toe { stroke: rgba(255, 250, 249, 0.35); }
.ear-in { fill: #dc9f89; }
.muzzle { fill: #f7e1d8; }
.eye,
.nose,
.nose-cat { fill: #4d130a; }
.shine { fill: #fffaf9; }

.toe,
.mouth,
.whisker {
  fill: none;
  stroke: #4d130a;
  stroke-width: 1.6;
  stroke-linecap: round;
}

.toe { stroke: rgba(77, 19, 10, 0.45); }
.whisker { stroke: rgba(77, 19, 10, 0.5); stroke-width: 1.2; }

/* ============================================================
   OLHAR
   ============================================================ */
.head {
  transform-box: fill-box;
  transform-origin: 30% 80%;
  transition: rotate 0.4s ease-out;
}

.eyes {
  transform-box: fill-box;
  transform-origin: center;
  transition: translate 0.18s ease-out;
}

/* Pisca de tempos em tempos enquanto espia */
.look .eyes {
  animation: blink 3.2s ease-in-out 0.6s infinite;
}

@keyframes blink {
  0%, 44%, 52%, 100% { scale: 1 1; }
  48% { scale: 1 0.1; }
}

/* ============================================================
   EXPRESSÕES
   ============================================================ */
.blush {
  fill: #e98f8f;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.smile .blush { opacity: 0.35; }
.pet .blush { opacity: 0.75; }

/* Piscadinha: só o olho da direita fecha */
.eye-r {
  transform-box: fill-box;
  transform-origin: center;
  transition: scale 0.12s ease;
}

.wink .eye-r {
  scale: 1 0.1;
}

.happy,
.mouth-open {
  stroke: #4d130a;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.happy { fill: none; }
.mouth-open { fill: #8f2c1e; }

/* Carinho: esfrega a cabeça de um lado para o outro */
.nuzzle {
  transform-box: fill-box;
  transform-origin: 20% 90%;
}

.pet .nuzzle {
  animation: nuzzle 0.5s ease-in-out 3;
}

@keyframes nuzzle {
  0%, 100% { rotate: 0deg; }
  25% { rotate: 7deg; }
  75% { rotate: -4deg; }
}

/* Coraçõezinhos subindo e sumindo */
.heart {
  fill: #e0607a;
  transform-box: fill-box;
  transform-origin: center;
  animation: float-heart 1.6s ease-out both;
}

.heart.h2 {
  animation-delay: 0.35s;
}

@keyframes float-heart {
  0% { opacity: 0; translate: 0 6px; scale: 0.4; }
  20% { opacity: 1; scale: 1; }
  100% { opacity: 0; translate: 3px -26px; scale: 0.9; }
}

@media (max-width: 768px) {
  .peek {
    --w: 78px;
  }
}
</style>
