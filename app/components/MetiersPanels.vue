<script setup lang="ts">
import { ref } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()

const activeIndex = ref(0)

const panels = [
  {
    division: 'Division 01',
    title: 'Import-Export & Fret International',
    badge: 'Port d\'Abidjan',
    badgeIconImg: '/images/port-conteneurs.jpg',
    bannerImg: '/images/port-conteneurs.jpg',
    bannerTag: 'Terminal FCL/LCL & Transit Douanier',
    bgImg: '/images/port-fret.jpg',
    description: 'Dédouanement maritime et aérien, documents transit douanier, fret FCL/LCL au Port Autonome d\'Abidjan et expéditions régionales vers le Burkina Faso, le Mali et toute la CEDEAO.',
    tags: ['Port Autonome d\'Abidjan', 'Corridor CEDEAO', 'Dédouanement 48h'],
    cta: 'Demander un chiffrage fret →',
    sector: 'Import-Export & Transit',
    color: 'gold'
  },
  {
    division: 'Division 02',
    title: 'Vente & Location de Véhicules',
    badge: 'Showroom Auto',
    badgeIconImg: '/images/hyundai-tucson.jpg',
    bannerImg: '/images/hyundai-tucson.jpg',
    bannerTag: 'Neufs 0 km & Occasions 120 Pts Certifiés',
    bgImg: '/images/concession-auto.jpg',
    description: 'Importation directe de berlines, 4x4 tout-terrain et pick-up de chantier neufs 0 km ou occasions expertisées en 120 points avec immatriculation et carte grise garanties.',
    tags: ['Garantie Moteur 12 mois', 'Immatriculation Rapide', 'Livraison Abidjan'],
    cta: 'Consulter les arrivages →',
    sector: 'Achat Véhicule',
    color: 'orange'
  },
  {
    division: 'Division 03',
    title: 'Transport Urbain & Interurbain',
    badge: 'Mobilité Urbaine',
    badgeIconImg: '/images/transport-urbain.jpg',
    bannerImg: '/images/autocars.jpg',
    bannerTag: 'Liaisons Abidjan & Villes de l\'Intérieur',
    bgImg: '/images/transport-urbain.jpg',
    description: 'Mobilité urbaine VTC dans le Grand Abidjan, liaisons interurbaines en autocars grand tourisme, navettes aéroport FHB et transport journalier de personnel pour entreprises.',
    tags: ['Navettes Aéroport FHB', 'VTC Grand Abidjan', 'Flottes Corporatives'],
    cta: 'Réserver une flotte →',
    sector: 'Transport Voyageurs & VTC',
    color: 'sky'
  },
  {
    division: 'Division 04',
    title: 'Entrepôt & Stockage Sécurisé',
    badge: 'Plateforme 24/7',
    badgeIconImg: '/images/entrepot.jpg',
    bannerImg: '/images/fret-routier.jpg',
    bannerTag: 'Magasins Sous Douane • Zone 4 & Yopougon',
    bgImg: '/images/entrepot.jpg',
    description: 'Magasins sous douane et entrepôts logistiques sécurisés 24/7 en Zone 4 et Yopougon. Manutention lourde, stockage de conteneurs et préparation de commandes expédiables.',
    tags: ['Surveillance Caméra 24/7', 'Manutention Chariots', 'Stockage Sous Douane'],
    cta: 'Consulter nos capacités →',
    sector: 'Entrepôt & Stockage',
    color: 'emerald'
  },
  {
    division: 'Division 05',
    title: 'Construction, BTP & Soudure',
    badge: 'Chantier BTP',
    badgeIconImg: '/images/genie-civil.jpg',
    bannerImg: '/images/genie-civil.jpg',
    bannerTag: 'Génie Civil • Soudure Haute Précision',
    bgImg: '/images/chantier-btp.jpg',
    description: 'Gros œuvre, villas haut de gamme, génie civil, réhabilitation d\'immeubles, voiries urbaines et vente directe de matériaux (acier, ciment, carrelage grès cérame et sanitaires).',
    tags: ['Gros Œuvre Certifié', 'Charpente & Soudure', 'Matériaux Direct Usine'],
    cta: 'Étudier votre projet BTP →',
    sector: 'Projet Construction BTP',
    color: 'gold'
  }
]
</script>

<template>
  <section id="metiers" class="py-20 sm:py-24 bg-navy-950 relative border-t border-white/5">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div class="text-center max-w-3xl mx-auto mb-14">
        <span class="inline-block px-3.5 py-1.5 rounded-lg bg-gold-500/10 border border-gold-500/30 text-gold-400 font-heading font-bold text-xs uppercase tracking-[0.2em] mb-3">
          Architecture Opérationnelle
        </span>
        <h2 class="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white">
          Cinq Métiers, Une Même Chaîne de Confiance
        </h2>
        <p class="mt-3 text-slate-300 text-base sm:text-lg">
          Touchez ou cliquez sur un métier pour découvrir la synergie opérationnelle qui relie nos activités du port jusqu'au chantier final.
        </p>
      </div>

      <!-- Accordéon extensible en Flexbox avec illustrations réelles -->
      <div class="flex flex-col lg:flex-row gap-3 min-h-[540px] lg:h-[500px]">
        <div 
          v-for="(panel, idx) in panels" 
          :key="panel.division"
          @click="activeIndex = idx"
          :class="[
            'panel-item group cursor-pointer rounded-2xl p-6 sm:p-7 flex flex-col justify-end border border-white/10',
            { 'active': activeIndex === idx }
          ]"
        >
          <!-- Image réelle d'illustration en arrière-plan -->
          <img 
            :src="assetUrl(panel.bgImg)" 
            :alt="panel.title" 
            class="panel-bg-img"
          />
          <div class="panel-overlay"></div>

          <div class="panel-content">
            <!-- Haut du panneau : Icône + Badge métier réel -->
            <div class="flex items-center justify-between mb-4">
              <div 
                class="w-12 h-12 rounded-xl bg-navy-900/80 backdrop-blur-md flex items-center justify-center shadow-md border"
                :class="panel.color === 'orange' ? 'border-brandOrange-500/30 text-brandOrange-400' : panel.color === 'sky' ? 'border-sky-400/30 text-sky-400' : panel.color === 'emerald' ? 'border-emerald-400/30 text-emerald-400' : 'border-gold-500/30 text-gold-400'"
              >
                <!-- Icones -->
                <svg v-if="idx === 0" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <svg v-else-if="idx === 1" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13m-14 0h14m-14 0v4a1 1 0 001 1h1a1 1 0 001-1v-1h8v1a1 1 0 001 1h1a1 1 0 001-1v-4M7.5 13.5h.01M16.5 13.5h.01" /></svg>
                <svg v-else-if="idx === 2" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                <svg v-else-if="idx === 3" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <div 
                class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-950/80 backdrop-blur-md shadow-sm border"
                :class="panel.color === 'orange' ? 'border-brandOrange-500/30 text-brandOrange-300' : panel.color === 'sky' ? 'border-sky-400/30 text-sky-300' : panel.color === 'emerald' ? 'border-emerald-400/30 text-emerald-300' : 'border-gold-500/30 text-gold-300'"
              >
                <img :src="assetUrl(panel.badgeIconImg)" :alt="panel.badge" class="w-6 h-6 rounded-full object-cover border border-gold-400" />
                <span class="text-[11px] font-bold uppercase tracking-wider hidden sm:inline">{{ panel.badge }}</span>
              </div>
            </div>

            <!-- Bas du panneau : Titre + Détails expansibles -->
            <div>
              <span 
                class="text-xs uppercase tracking-widest font-bold block mb-1"
                :class="panel.color === 'orange' ? 'text-brandOrange-400' : panel.color === 'sky' ? 'text-sky-400' : panel.color === 'emerald' ? 'text-emerald-400' : 'text-gold-400'"
              >
                {{ panel.division }}
              </span>
              <h3 class="font-heading font-black text-xl sm:text-2xl text-white mb-2 drop-shadow">{{ panel.title }}</h3>
              
              <div class="panel-details">
                <!-- Bannière d'illustration de terrain -->
                <div class="relative w-full h-24 sm:h-28 rounded-xl overflow-hidden mb-3 border border-white/15 shadow-md">
                  <img :src="assetUrl(panel.bannerImg)" :alt="panel.bannerTag" class="w-full h-full object-cover" />
                  <div class="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-navy-950/85 backdrop-blur-sm text-[10px] font-semibold border border-gold-500/20 text-gold-300">
                    {{ panel.bannerTag }}
                  </div>
                </div>
                <p class="text-xs sm:text-sm text-slate-200 leading-relaxed mb-3">
                  {{ panel.description }}
                </p>
                <div class="flex flex-wrap gap-1.5 mb-3">
                  <span v-for="t in panel.tags" :key="t" class="px-2 py-0.5 rounded bg-white/10 text-[10px] text-slate-300">
                    {{ t }}
                  </span>
                </div>
                <button 
                  type="button"
                  @click.stop="openQuoteModal(panel.sector)" 
                  class="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase hover:text-white transition-colors"
                  :class="panel.color === 'orange' ? 'text-brandOrange-400' : panel.color === 'sky' ? 'text-sky-400' : panel.color === 'emerald' ? 'text-emerald-400' : 'text-gold-400'"
                >
                  <span>{{ panel.cta }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
