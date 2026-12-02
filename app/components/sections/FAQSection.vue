<script setup>
// Perguntas frequentes — novo layout. Usa <details>/<summary> nativos:
// abre e fecha sem JavaScript, com teclado e leitor de tela.
const WHATSAPP = 'https://wa.me/5511966176405?text=' + encodeURIComponent('Olá, Dra. Fernanda! Tenho uma dúvida sobre o atendimento.')

const faqs = [
  {
    question: 'A acupuntura dói no animal?',
    answer: 'Na grande maioria dos casos, não. As agulhas são muito finas e a aplicação é feita com técnica e calma. Muitos animais relaxam tanto que chegam a dormir durante a sessão.'
  },
  {
    question: 'Quais regiões são atendidas?',
    answer: 'O atendimento em domicílio cobre a cidade de São Paulo (com foco na Zona Leste) e a região do Vale do Paraíba / Alto Tietê. Em clínica, atendo na Fisio Care Pet, na Penha.'
  },
  {
    question: 'Como funciona a consultoria online?',
    answer: 'É voltada para comportamento. Por videochamada, entendemos a rotina, o ambiente e os desafios, e montamos juntos um plano de manejo com adestramento positivo.'
  },
  {
    question: 'Preciso de indicação de outro veterinário?',
    answer: 'Não. Mas o trabalho integrativo funciona muito bem junto com o veterinário clínico do seu animal. Se houver exames recentes, traga para a avaliação inicial.'
  },
  {
    question: 'Quantas sessões são necessárias?',
    answer: 'Depende do quadro (agudo ou crônico) e do objetivo do tratamento. Depois da primeira avaliação, defino um protocolo individual com a frequência sugerida.'
  }
]
</script>

<template>
  <section class="faq">
    <div class="wrap faq-grid">
      <div class="faq-head">
        <h2>Perguntas frequentes</h2>
        <p>Não encontrou o que procurava? Pergunte direto, respondo pessoalmente.</p>
        <a :href="WHATSAPP" target="_blank" rel="noopener" class="link-cta">
          Perguntar no WhatsApp <Icon name="ph:arrow-up-right" />
        </a>
      </div>

      <div class="faq-list">
        <details v-for="item in faqs" :key="item.question" name="faq">
          <summary>
            <span>{{ item.question }}</span>
            <Icon name="ph:plus" class="faq-icon" />
          </summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  padding: clamp(4.5rem, 9vw, 7.5rem) 0;
  background: var(--color-bg-warm);
}

.faq-grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(2.5rem, 6vw, 5.5rem);
  align-items: start;
}

.faq-head h2 {
  max-width: 10ch;
}

.faq-head p {
  font-size: 1.0625rem;
  max-width: 24rem;
  margin-bottom: 1.75rem;
}

details {
  border-top: 1px solid var(--line);
}

details:last-child {
  border-bottom: 1px solid var(--line);
}

summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.4rem 0;
  cursor: pointer;
  list-style: none;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--burgundy);
  letter-spacing: -0.01em;
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover span {
  text-decoration: underline;
  text-decoration-color: var(--rose);
  text-underline-offset: 5px;
}

/* O "+" gira e vira "×" quando a pergunta está aberta */
.faq-icon {
  flex-shrink: 0;
  font-size: 1.25rem;
  color: var(--color-primary-light);
  transition: transform 0.4s var(--ease-out);
}

details[open] .faq-icon {
  transform: rotate(45deg);
}

details p {
  margin: 0;
  padding: 0 3rem 1.5rem 0;
  max-width: 40rem;
  animation: answer-in 0.5s var(--ease-out);
}

@keyframes answer-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .faq-icon {
    transition: none;
  }

  details p {
    animation: none;
  }
}

@media (max-width: 1024px) {
  .faq-grid {
    grid-template-columns: 1fr;
  }

  .faq-head h2 {
    max-width: none;
  }
}

@media (max-width: 680px) {
  summary {
    font-size: 1.0625rem;
  }

  details p {
    padding-right: 0;
  }
}
</style>
