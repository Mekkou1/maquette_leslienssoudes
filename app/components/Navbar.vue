<script setup lang="ts">
import { ref } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()
const isMobileMenuOpen = ref(false)

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function handleMobileNav(sector?: string) {
  isMobileMenuOpen.value = false
  if (sector) {
    openQuoteModal(sector)
  }
}
</script>

<template>
  <header id="navbar" class="fixed top-0 inset-x-0 z-50 bg-navy-950/90 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo Officiel Authentique LES LIENS SOUDÉS -->
        <a href="#accueil" class="flex items-center gap-3.5 group focus:outline-none">
          <div class="relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-br from-gold-400 via-gold-500 to-brandOrange-500 shadow-lg shadow-gold-500/25 group-hover:scale-105 transition-transform shrink-0">
            <img 
              :src="assetUrl('/logo_les_liens_soude_logistique (2).jpg')" 
              alt="Logo officiel Les Liens Soudé" 
              class="w-full h-full rounded-full object-cover"
            />
          </div>
          <div class="flex flex-col">
            <span class="font-heading font-black text-lg sm:text-xl tracking-wider text-white leading-tight group-hover:text-gold-400 transition-colors">
              LES LIENS SOUDÉS
            </span>
            <span class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Logistique • Véhicules • Transport • BTP
            </span>
          </div>
        </a>

        <!-- Menu Desktop -->
        <nav class="hidden xl:flex items-center gap-7 text-sm font-semibold tracking-wide text-slate-200">
          <a href="#accueil" class="hover:text-gold-400 transition-colors">Accueil</a>
          <a href="#metiers" class="hover:text-gold-400 transition-colors">Écosystème</a>
          <a href="#poles" class="hover:text-gold-400 transition-colors">Nos 6 Pôles</a>
          <a href="#transport" class="hover:text-gold-400 transition-colors">Transport &amp; Mobilité</a>
          <a href="#catalogue" class="hover:text-gold-400 transition-colors">Véhicules</a>
          <a href="#construction" class="hover:text-gold-400 transition-colors">BTP &amp; Matériaux</a>
          <a href="#synergie" class="hover:text-gold-400 transition-colors">Showrooms &amp; Flotte</a>
          <a href="#contact" class="hover:text-gold-400 transition-colors">Contact</a>
        </nav>

        <!-- CTA & Menu Mobile -->
        <div class="flex items-center gap-3">
          <button 
            type="button"
            @click="openQuoteModal('Demande générale')" 
            class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-bold text-sm tracking-wide shadow-lg shadow-brandOrange-500/25 hover:brightness-110 transition-all hover:-translate-y-0.5"
          >
            <span>Demander un Devis</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </button>

          <!-- Burger Mobile -->
          <button 
            type="button"
            @click="toggleMobileMenu" 
            aria-label="Ouvrir le menu de navigation" 
            class="xl:hidden p-2.5 rounded-xl bg-navy-900 border border-white/10 text-white hover:text-gold-400 focus:outline-none"
          >
            <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Tiroir Mobile -->
    <div v-show="isMobileMenuOpen" class="xl:hidden bg-navy-950/98 border-b border-white/10 px-4 pt-4 pb-6 space-y-2.5">
      <a href="#accueil" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Accueil</a>
      <a href="#metiers" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Écosystème (5 Métiers)</a>
      <a href="#poles" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Nos 6 Pôles d'Excellence</a>
      <a href="#transport" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Transport Urbain &amp; Interurbain</a>
      <a href="#catalogue" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Véhicules Neufs &amp; Occasion</a>
      <a href="#construction" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Construction, Carreaux &amp; Sanitaires</a>
      <a href="#synergie" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Showrooms &amp; Entrepôt</a>
      <a href="#contact" @click="handleMobileNav()" class="block px-4 py-2.5 rounded-xl font-semibold text-white hover:bg-navy-900 hover:text-gold-400">Nous Contacter</a>
      <div class="pt-3">
        <button 
          type="button"
          @click="handleMobileNav('Demande générale mobile')" 
          class="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-extrabold text-center shadow-lg"
        >
          Demander une Cotation Immédiate
        </button>
      </div>
    </div>
  </header>
</template>
