<script setup lang="ts">
import { ref } from 'vue'

const isPopoverOpen = ref(false)

function togglePopover() {
  isPopoverOpen.value = !isPopoverOpen.value
}
</script>

<template>
  <div id="techartisan-badge" class="fixed bottom-5 left-5 z-40 font-sans">
    <!-- Bouton pillule flottante -->
    <div 
      @click="togglePopover" 
      class="cursor-pointer flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-navy-950/95 hover:bg-navy-900 border border-gold-500/40 text-white shadow-2xl backdrop-blur-md transition-all hover:scale-105 hover:border-gold-400"
    >
      <div class="w-6 h-6 rounded-full bg-gradient-to-tr from-gold-500 to-brandOrange-500 flex items-center justify-center text-navy-950 font-black text-xs shadow">
        ⚡
      </div>
      <div class="flex flex-col text-left">
        <span class="text-[9px] uppercase tracking-wider text-gold-400 font-bold leading-none">Développé par</span>
        <span class="text-xs font-black text-white leading-tight">TechArtisan</span>
      </div>
      <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-0.5"></span>
    </div>

    <!-- Mini-carte popover détaillée des coordonnées -->
    <div 
      v-show="isPopoverOpen" 
      class="absolute bottom-14 left-0 w-80 sm:w-96 rounded-2xl bg-navy-950/95 border border-gold-500/30 p-5 shadow-2xl backdrop-blur-xl text-slate-300 text-xs animate-in fade-in zoom-in-95 duration-200"
    >
      <div class="flex items-start justify-between pb-3 border-b border-white/10 mb-3">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-sm font-black text-white">TechArtisan CI</span>
            <span class="px-2 py-0.5 rounded text-[9px] font-bold bg-gold-500/20 text-gold-400 border border-gold-500/30">Développeur Web</span>
          </div>
          <p class="text-[11px] text-slate-400 mt-0.5">Solutions Informatiques &amp; Transformation Digitale</p>
        </div>
        <button 
          type="button"
          @click="isPopoverOpen = false" 
          class="text-slate-400 hover:text-white p-1" 
          title="Fermer"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <p class="text-slate-300 leading-relaxed mb-3 text-[11px]">
        Cette maquette interactive a été entièrement conçue et réalisée par <strong class="text-gold-400">TechArtisan</strong> pour la société <strong class="text-white">LES LIENS SOUDÉS</strong>.
      </p>

      <!-- Coordonnées Développeur TechArtisan -->
      <div class="space-y-1.5 mb-3 bg-navy-900/80 p-3 rounded-xl border border-white/5 text-[11px]">
        <div class="text-[10px] font-bold text-gold-400 uppercase tracking-wider mb-1">Développeur : TechArtisan CI</div>
        <div class="flex items-center justify-between">
          <span class="text-slate-400 flex items-center gap-1.5"><i class="fas fa-globe text-gold-400"></i> Site officiel :</span>
          <a href="https://www.techartisanci.online" target="_blank" rel="noopener noreferrer" class="font-bold text-gold-400 hover:underline">www.techartisanci.online</a>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-slate-400 flex items-center gap-1.5"><i class="fab fa-whatsapp text-emerald-400"></i> Contact TechArtisan :</span>
          <a href="https://wa.me/2250555667423" target="_blank" rel="noopener noreferrer" class="font-bold text-white hover:text-gold-400">+225 05 55 66 74 23</a>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-slate-400 flex items-center gap-1.5"><i class="fas fa-envelope text-brandOrange-400"></i> E-mail :</span>
          <a href="mailto:direction.techartisan@gmail.com" class="font-semibold text-slate-200 hover:underline">direction.techartisan@gmail.com</a>
        </div>
      </div>

      <!-- Coordonnées Client LES LIENS SOUDÉS -->
      <div class="space-y-1.5 mb-3 bg-gold-500/10 p-3 rounded-xl border border-gold-500/20 text-[11px]">
        <div class="text-[10px] font-bold text-gold-300 uppercase tracking-wider mb-1">Siège LES LIENS SOUDÉS</div>
        <div class="flex items-start justify-between gap-2">
          <span class="text-slate-400 flex items-center gap-1.5 shrink-0"><i class="fas fa-map-marker-alt text-brandOrange-400"></i> Adresse :</span>
          <span class="text-white text-right">Abidjan, Yopougon Cité Verte Carrefour Sebaco</span>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-slate-400 flex items-center gap-1.5"><i class="fas fa-phone text-gold-400"></i> Fixe Entreprise :</span>
          <a href="tel:+2252724266438" class="font-bold text-white hover:text-gold-400">27 24 26 64 38</a>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-slate-400 flex items-center gap-1.5"><i class="fab fa-whatsapp text-emerald-400"></i> Mobile / WhatsApp :</span>
          <a href="https://wa.me/2250700943359" target="_blank" rel="noopener noreferrer" class="font-bold text-emerald-400 hover:underline">07 00 94 33 59</a>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <a href="https://wa.me/2250700943359" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] uppercase transition-colors" title="Contacter Les Liens Soudés">
          <i class="fab fa-whatsapp"></i>
          <span>WhatsApp Client</span>
        </a>
        <a href="https://www.techartisanci.online" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-[11px] uppercase transition-colors" title="Visiter TechArtisan">
          <i class="fas fa-external-link-alt"></i>
          <span>Site Développeur</span>
        </a>
      </div>
    </div>
  </div>
</template>
