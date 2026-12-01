<script setup lang="ts">
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()
</script>

<template>
  <section id="transport" class="py-20 sm:py-28 bg-navy-900 text-white relative overflow-hidden border-t border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
        
        <!-- Visuel illustré avec status badge -->
        <div class="lg:col-span-6">
          <div class="relative rounded-2xl overflow-hidden border border-gold-500/35 shadow-2xl bg-navy-950">
            <img
              :src="assetUrl('/images/port-fret.jpg')"
              alt="Flotte logistique et transport Les Liens Soudés"
              class="w-full h-[360px] sm:h-[440px] object-cover opacity-90"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent"></div>
            
            <div class="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-4 bg-navy-950/90 backdrop-blur-md p-4 rounded-xl border border-white/10">
              <div>
                <p class="text-xs uppercase tracking-widest text-gold-400 font-bold">Corridors Abidjan &bull; CEDEAO</p>
                <p class="font-heading font-black text-white text-base sm:text-lg">Suivi Satellitaire GPS en Direct</p>
              </div>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Flotte Opérationnelle
              </span>
            </div>
          </div>
        </div>

        <!-- Détails Opérationnels Transport Urbain & Interurbain -->
        <div class="lg:col-span-6 space-y-6">
          <span class="inline-block px-3.5 py-1.5 rounded-lg bg-gold-500/15 border border-gold-500/30 text-gold-400 font-heading font-bold text-xs uppercase tracking-[0.2em]">
            Mobilité Quotidienne &amp; Fret Lourd
          </span>
          <h2 class="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            En Ville comme entre les Villes : Vos Liaisons Sécurisées
          </h2>
          <p class="text-slate-300 text-base leading-relaxed">
            Nous répondons à vos impératifs de ponctualité grâce à une flotte diversifiée : VTC pour le transport de collaborateurs à Abidjan, autocars grand confort vers l'intérieur, et semi-remorques pour le fret lourd.
          </p>

          <!-- Route Animée -->
          <div class="relative py-2">
            <p class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">Flux logistique continu en temps réel :</p>
            <div class="relative h-2 w-full rounded-full bg-navy-800 overflow-hidden border border-white/10">
              <div class="absolute inset-0 animated-road-strip"></div>
              <!-- Véhicule lumineux en déplacement -->
              <div class="absolute top-0 w-16 h-full rounded-full bg-gradient-to-r from-transparent via-gold-400 to-brandOrange-500 animate-drive-road shadow-[0_0_12px_#F3B62B]"></div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div class="p-4 rounded-xl bg-navy-950/80 border border-white/10">
              <h4 class="font-heading font-bold text-white text-base flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-gold-500"></span>
                Transport Urbain (VTC &amp; Taxis)
              </h4>
              <p class="text-sm text-slate-400 mt-1">Courses urbaines rapides, navettes VIP et transport journalier de personnel.</p>
            </div>
            <div class="p-4 rounded-xl bg-navy-950/80 border border-white/10">
              <h4 class="font-heading font-bold text-white text-base flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-brandOrange-500"></span>
                Autocars Interurbains
              </h4>
              <p class="text-sm text-slate-400 mt-1">Lignes régulières climatisées équipées Wi-Fi vers Bouaké, Yamoussoukro, etc.</p>
            </div>
            <div class="p-4 rounded-xl bg-navy-950/80 border border-white/10">
              <h4 class="font-heading font-bold text-white text-base flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
                Porte-Conteneurs 20' &amp; 40'
              </h4>
              <p class="text-sm text-slate-400 mt-1">Enlèvement quai portuaire et livraison sur site industriel sécurisée.</p>
            </div>
            <div class="p-4 rounded-xl bg-navy-950/80 border border-white/10">
              <h4 class="font-heading font-bold text-white text-base flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                Assurance Marchandises Ad Valorem
              </h4>
              <p class="text-sm text-slate-400 mt-1">Couverture intégrale de vos cargaisons avec rapport de géolocalisation.</p>
            </div>
          </div>

          <div class="pt-2">
            <button 
              type="button"
              @click="openQuoteModal('Transport & Logistique')" 
              class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-heading font-bold text-sm transition-colors"
            >
              <span>Planifier une Expédition ou un Trajet</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </button>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>
