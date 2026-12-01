<script setup lang="ts">
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()
</script>

<template>
  <section id="synergie" class="relative py-20 sm:py-28 bg-navy-900 overflow-hidden border-t border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Bandeau d'Alliance des deux Logos Officiels -->
      <div class="mb-16 p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-navy-950 via-navy-850 to-navy-950 border border-gold-500/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div class="flex items-center gap-4">
          <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-br from-gold-400 to-brandOrange-500 shrink-0 shadow-lg">
            <img 
              :src="assetUrl('/logo_les_liens_soude_logistique (2).jpg')" 
              alt="Logo Logistique" 
              class="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <span class="text-xs font-heading font-bold uppercase tracking-wider text-gold-400">Pôle International</span>
            <h4 class="font-heading font-black text-lg sm:text-xl text-white">Logistique, Fret &amp; Véhicules</h4>
            <p class="text-xs text-slate-300 mt-0.5">Maritime, aérien, routier, entreposage et négoce automobile.</p>
          </div>
        </div>

        <div class="flex items-center gap-3 shrink-0 py-2 px-4 rounded-2xl bg-navy-900 border border-white/15">
          <span class="text-2xl">🤝</span>
          <div class="text-center">
            <span class="block text-[11px] font-heading font-black text-gold-400 uppercase tracking-widest">Une Seule Alliance</span>
            <span class="text-xs text-white font-semibold">Synergie Opérationnelle Complète</span>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div>
            <span class="text-xs font-heading font-bold uppercase tracking-wider text-brandOrange-500">Pôle Bâtiment</span>
            <h4 class="font-heading font-black text-lg sm:text-xl text-white">Construction, Soudure &amp; Finitions</h4>
            <p class="text-xs text-slate-300 mt-0.5">Génie civil, métallerie, carreaux grand format et sanitaires.</p>
          </div>
          <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-br from-brandOrange-500 to-gold-400 shrink-0 shadow-lg">
            <img 
              :src="assetUrl('/logo_les_liens_soude_btp.jpg')" 
              alt="Logo BTP" 
              class="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>

      </div>

      <!-- Galerie Visuelle Composite 4 Photos Réelles -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div class="lg:col-span-6 grid grid-cols-2 gap-4">
          <div class="space-y-4">
            <img 
              :src="assetUrl('/images/entrepot.jpg')" 
              alt="Entrepôt logistique moderne et stockage" 
              class="w-full h-48 sm:h-56 object-cover rounded-2xl shadow-lg border border-white/10"
            />
            <img 
              :src="assetUrl('/images/showroom-sanitaires.jpg')" 
              alt="Showroom sanitaires et carreaux contemporains" 
              class="w-full h-40 sm:h-48 object-cover rounded-2xl shadow-lg border border-white/10"
            />
          </div>
          <div class="pt-6 space-y-4">
            <img 
              :src="assetUrl('/images/flotte-autoroute.jpg')" 
              alt="Flotte de transport Les Liens Soudés sur autoroute" 
              class="w-full h-40 sm:h-48 object-cover rounded-2xl shadow-lg border border-white/10"
            />
            <img 
              :src="assetUrl('/images/immeuble-btp.jpg')" 
              alt="Immeuble moderne réalisé par le pôle BTP" 
              class="w-full h-48 sm:h-56 object-cover rounded-2xl shadow-lg border border-white/10"
            />
          </div>
        </div>

        <!-- Texte de valeur ajoutée -->
        <div class="lg:col-span-6 text-white space-y-6">
          <span class="inline-block px-3.5 py-1.5 rounded-full bg-gold-500/20 text-gold-400 font-heading font-bold text-xs uppercase tracking-wider">
            Un Interlocuteur Unique en Côte d'Ivoire
          </span>
          <h2 class="font-heading font-black text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Importer, Transporter et Bâtir sans Rupture de Chaîne
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Grâce à notre infrastructure intégrée à Abidjan, nous éliminons les intermédiaires. Nous importons directement vos véhicules et vos matériaux de construction, assurons leur dédouanement et les livrons avec notre propre flotte sur vos chantiers à Abidjan, Yamoussoukro, San-Pédro ou Bouaké.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="p-4 rounded-xl bg-navy-950/80 border border-white/10">
              <h4 class="font-heading font-bold text-gold-400 text-base mb-1">Showrooms Permanents</h4>
              <p class="text-sm text-slate-300">Exposition permanente de véhicules neufs, carreaux grand format et sanitaires en Zone 4 et Yopougon.</p>
            </div>
            <div class="p-4 rounded-xl bg-navy-950/80 border border-white/10">
              <h4 class="font-heading font-bold text-brandOrange-500 text-base mb-1">Flotte Connectée GPS</h4>
              <p class="text-sm text-slate-300">Traçabilité satellitaire en direct de vos expéditions, conteneurs et transferts voyageurs.</p>
            </div>
          </div>

          <div class="pt-2">
            <button 
              type="button"
              @click="openQuoteModal('Rendez-vous Showroom / Direction')" 
              class="inline-flex items-center gap-3 bg-brandOrange-500 hover:bg-brandOrange-600 text-white font-heading font-bold px-8 py-4 rounded-xl shadow-lg transition-all"
            >
              <span>Prendre Rendez-vous en Agence</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
