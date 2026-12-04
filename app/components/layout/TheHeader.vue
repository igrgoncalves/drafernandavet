<script setup>
const isMenuOpen = ref(false)
const isScrolled = ref(false)
const isServicesOpen = ref(false)

const navLinks = [
  { name: 'Início', path: '/' },
  { name: 'Sobre', path: '/sobre' },
  { 
    name: 'Serviços', 
    path: '/servicos',
    hasDropdown: true,
    children: [
      { name: 'Cães e gatos', path: '/servicos/pequenos-animais', icon: 'ph:dog', desc: 'Reabilitação, dor crônica e pós-operatório' },
      { name: 'Equinos', path: '/servicos/equinos', icon: 'ph:horse', desc: 'Trabalho e reprodução, na propriedade' },
      { name: 'Comportamento', path: '/servicos/comportamento', icon: 'ph:brain', desc: 'Medo, agressividade e ansiedade, também online' },
      { name: 'Todos os serviços', path: '/servicos', icon: 'ph:squares-four', desc: 'Formatos de atendimento e terapias' }
    ]
  },
  { name: 'Blog', path: '/blog' },
  { name: 'Contato', path: '/contato' }
]

if (import.meta.client) {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  if (isMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}
</script>

<template>
  <header :class="['the-header', { 'header-scrolled': isScrolled }]">
    <div class="container">
      <div :class="['header-wrapper', { 'menu-open': isMenuOpen }]">
        <NuxtLink to="/" class="logo">
          <div class="logo-icon">
            <Icon name="ph:leaf-bold" />
          </div>
          <span class="logo-text">Dra. Fernanda <span>Moreno</span></span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="desktop-nav">
          <div class="nav-links-wrapper">
            <template v-for="link in navLinks" :key="link.path">
              <!-- Item com Dropdown -->
              <div 
                v-if="link.hasDropdown" 
                class="nav-item-dropdown"
                @mouseenter="isServicesOpen = true"
                @mouseleave="isServicesOpen = false"
              >
                <NuxtLink 
                  :to="link.path"
                  class="nav-link dropdown-trigger"
                  active-class="active"
                >
                  <span>{{ link.name }}</span>
                  <Icon name="ph:caret-down-bold" class="dropdown-caret" />
                  <span class="underline"></span>
                </NuxtLink>

                <!-- Dropdown Menu -->
                <Transition name="dropdown-fade">
                  <div v-show="isServicesOpen" class="dropdown-menu">
                    <NuxtLink 
                      v-for="sub in link.children" 
                      :key="sub.path" 
                      :to="sub.path"
                      class="dropdown-item"
                    >
                      <div class="dropdown-item-icon">
                        <Icon :name="sub.icon" />
                      </div>
                      <div class="dropdown-item-text">
                        <span class="dropdown-item-title">{{ sub.name }}</span>
                        <span class="dropdown-item-desc">{{ sub.desc }}</span>
                      </div>
                    </NuxtLink>
                  </div>
                </Transition>
              </div>

              <!-- Link Normal -->
              <NuxtLink 
                v-else
                :to="link.path"
                class="nav-link"
                active-class="active"
              >
                {{ link.name }}
                <span class="underline"></span>
              </NuxtLink>
            </template>
          </div>
          <div class="nav-actions">
            <AppButton to="/contato" size="sm" variant="primary" class="cta-btn">Agendar</AppButton>
          </div>
        </nav>

        <!-- Tablet/celular: botão de menu (o WhatsApp fica no botão flutuante) -->
        <div class="mobile-actions">
          <button
            :class="['mobile-toggle', { 'is-active': isMenuOpen }]"
            @click="toggleMenu"
            aria-label="Menu"
          >
            <span class="line"></span>
            <span class="line"></span>
            <span class="line"></span>
          </button>
        </div>

        <!-- Mobile Nav Overlay -->
        <Transition name="overlay">
          <div v-if="isMenuOpen" class="mobile-nav-overlay" @click="toggleMenu">
            <nav class="mobile-nav-content" @click.stop>
              <template v-for="link in navLinks" :key="link.path">
                <NuxtLink 
                  :to="link.path"
                  class="mobile-nav-link"
                  active-class="active"
                  @click="toggleMenu"
                >
                  {{ link.name }}
                </NuxtLink>
                <!-- Sublinks no Mobile -->
                <div v-if="link.hasDropdown" class="mobile-sublinks">
                  <NuxtLink 
                    v-for="sub in link.children" 
                    :key="sub.path" 
                    :to="sub.path"
                    class="mobile-sublink"
                    active-class="active"
                    @click="toggleMenu"
                  >
                    <Icon :name="sub.icon" />
                    <span>{{ sub.name }}</span>
                  </NuxtLink>
                </div>
              </template>
              <AppButton to="/contato" variant="primary" size="lg" @click="toggleMenu">Agendar Consulta</AppButton>
            </nav>
          </div>
        </Transition>
      </div>
    </div>
  </header>
</template>

<style scoped>
.the-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  padding: 2rem 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.header-scrolled {
  padding: 1rem 0;
}

.header-wrapper {
  background: rgba(253, 251, 247, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(114, 30, 18, 0.08);
  border-radius: 100px;
  padding: 0.75rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.4s ease;
  box-shadow: 0 4px 20px -5px rgba(0, 0, 0, 0.03);
}

/* Com o menu aberto, sem desfoque: o backdrop-filter faria a cápsula prender o
   overlay (position: fixed) dentro dela, e ele não cobriria a tela inteira */
.header-wrapper.menu-open {
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.header-scrolled .header-wrapper {
  background: rgba(253, 251, 247, 0.9);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.08);
  border-color: rgba(114, 30, 18, 0.15);
  padding: 0.5rem 1.5rem;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo-icon {
  width: 32px;
  height: 32px;
  background: var(--color-primary);
  color: var(--color-white);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 1rem;
  transition: var(--transition-smooth);
}

.logo:hover .logo-icon {
  transform: rotate(15deg) scale(1.1);
  background: var(--color-accent);
}

.logo-text {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-primary);
  letter-spacing: -0.5px;
}

.logo-text span {
  color: var(--color-accent);
}

/* Desktop Nav */
.desktop-nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links-wrapper {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav-link {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-light);
  padding: 0.25rem 0;
  position: relative;
  transition: var(--transition-smooth);
}

.nav-link:hover, .nav-link.active {
  color: var(--color-primary);
}

.underline {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--color-accent);
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover .underline,
.nav-link.active .underline {
  width: 100%;
}

/* Dropdown Menu Desktop */
.nav-item-dropdown {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.dropdown-caret {
  font-size: 0.75rem;
  transition: var(--transition-smooth);
}

.nav-item-dropdown:hover .dropdown-caret {
  transform: rotate(180deg);
  color: var(--color-primary);
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-top: 1rem;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(114, 30, 18, 0.12);
  border-radius: 20px;
  box-shadow: 0 15px 35px -5px rgba(0, 0, 0, 0.1);
  padding: 0.75rem;
  min-width: 270px;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  z-index: 100;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.65rem 0.85rem;
  border-radius: 12px;
  text-decoration: none;
  transition: var(--transition-smooth);
}

.dropdown-item:hover {
  background: rgba(185, 116, 98, 0.08);
  transform: translateX(3px);
}

.dropdown-item-icon {
  width: 34px;
  height: 34px;
  background: rgba(114, 30, 18, 0.08);
  color: var(--color-primary);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
  transition: var(--transition-smooth);
}

.dropdown-item:hover .dropdown-item-icon {
  background: var(--color-primary);
  color: var(--color-white);
}

.dropdown-item-text {
  display: flex;
  flex-direction: column;
}

.dropdown-item-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-primary);
  line-height: 1.2;
}

.dropdown-item-desc {
  font-size: 0.75rem;
  color: var(--color-text-light);
  margin-top: 0.15rem;
}

.dropdown-fade-enter-active, .dropdown-fade-leave-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.dropdown-fade-enter-from, .dropdown-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(8px);
}

/* Mobile Sublinks */
.mobile-sublinks {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: rgba(114, 30, 18, 0.04);
  padding: 1rem 1.5rem;
  border-radius: 16px;
  width: auto; /* acompanha o item mais longo */
}

.mobile-sublink {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-primary);
  text-decoration: none;
  white-space: nowrap;
}

.mobile-sublink .iconify {
  flex-shrink: 0;
  font-size: 1.2rem;
  color: var(--color-accent);
}

/* Ações do tablet/celular (botão de menu) */
.mobile-actions {
  display: none;
  align-items: center;
  gap: 1rem;
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  width: 24px;
  height: 18px;
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 1001;
}

.line {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--color-primary);
  position: absolute;
  transition: all 0.3s ease;
}

.line:nth-child(1) { top: 0; }
.line:nth-child(2) { top: 50%; transform: translateY(-50%); }
.line:nth-child(3) { bottom: 0; }

.mobile-toggle.is-active .line:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.mobile-toggle.is-active .line:nth-child(2) { opacity: 0; }
.mobile-toggle.is-active .line:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

/* Mobile Overlay */
.mobile-nav-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: #fffaf9; /* opaco: o texto da página não aparece por trás dos itens */
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-nav-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.mobile-nav-link {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-primary);
}

/* Transitions */
.overlay-enter-active, .overlay-leave-active { transition: opacity 0.4s ease; }
.overlay-enter-from, .overlay-leave-to { opacity: 0; }

@media (max-width: 1024px) {
  .desktop-nav { display: none; }
  .mobile-actions { display: flex; }
  .mobile-toggle { display: block; }
  .header-wrapper { padding: 0.75rem 1.5rem; }
}

@media (max-width: 768px) {
  .the-header { padding: 1rem 0; }
  .logo-text { font-size: 1rem; }
  .header-wrapper { padding: 0.6rem 1.25rem 0.6rem 0.9rem; }
}

/* Celular: só o ícone, num círculo (o nome continua no aria-label),
   para o nome da Dra. caber numa linha só */
@media (max-width: 480px) {
  .logo-text { white-space: nowrap; }
  .mobile-actions { gap: 0.85rem; }
}

/* Celulares pequenos (360px): um pouco mais de folga entre nome e botões */
@media (max-width: 380px) {
  .header-wrapper { padding-right: 1rem; }
  .logo { gap: 0.4rem; }
  .logo-text { font-size: 0.9375rem; }
  .mobile-actions { gap: 0.7rem; }
}
</style>
