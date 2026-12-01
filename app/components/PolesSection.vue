<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()

const selectedCategory = ref('all')

const categories = [
  { id: 'all', label: 'Tous les Pôles (6)' },
  { id: 'auto', label: 'Vente & Location Auto' },
  { id: 'transport', label: 'Urbain (VTC) & Interurbain' },
  { id: 'btp', label: 'Construction & Sanitaires' },
  { id: 'logistique', label: 'Import-Export & Fret Lourd' }
]

const poles = [
  {
    id: 1,
    category: 'auto',
    badge: 'Concession & Négoce',
    badgeColor: 'bg-gold-500 text-navy-950',
    title: 'Vente de Véhicules Neufs & d\'Occasion',
    img: '/images/concession-auto.jpg',
    desc: 'Grand choix de 4x4 tout-terrain (Toyota, Mitsubishi), berlines de direction et utilitaires révisés. Importation clé en main et formalités d\'immatriculation prises en charge.',
    points: [
      'Gamme 0 km sous garantie constructeur (3 ans)',
      'Occasions certifiées et inspectées en 120 points',
      'Solutions de financement & reprise de flotte'
    ],
    sector: 'Achat Véhicule Neuf ou Occasion',
    btnLabel: 'Demander le catalogue / Devis'
  },
  {
    id: 2,
    category: 'auto',
    badge: 'Location & Leasing Pro',
    badgeColor: 'bg-brandOrange-500 text-white',
    title: 'Location de Véhicules Courte & Longue Durée',
    img: '/images/hyundai-tucson.jpg',
    desc: 'Formules flexibles de location pour entreprises, délégations, expatriés et événements VIP. Disponibilité avec chauffeurs expérimentés bilingues ou en conduite libre.',
    points: [
      'Transferts et navettes aéroport FHB Félix Houphouët-Boigny',
      'Mise à disposition 4x4 missions intérieures & chantiers',
      'Assurance tous risques et véhicule de remplacement'
    ],
    sector: 'Location de Véhicule',
    btnLabel: 'Réserver un véhicule'
  },
  {
    id: 3,
    category: 'transport',
    badge: 'Mobilité Urbaine & Voyages',
    badgeColor: 'bg-sky-500 text-white',
    title: 'Transport Urbain (VTC) & Autocars Interurbains',
    img: '/images/transport-urbain.jpg',
    desc: 'Une flotte moderne connectée pour le Grand Abidjan et des liaisons régulières grand confort en autocars climatisés vers l\'intérieur.',
    points: [
      'Gestion de flotte de taxis-compteurs & berlines VTC',
      'Lignes directes Abidjan - Bouaké - Yamoussoukro - San-Pédro',
      'Transport quotidien de personnel d\'usines & institutions'
    ],
    sector: 'Transport Urbain VTC / Autocars Interurbains',
    btnLabel: 'Partenariat Flotte / Ligne de transport'
  },
  {
    id: 4,
    category: 'btp',
    badge: 'BTP & Génie Civil',
    badgeColor: 'bg-gold-500 text-navy-950',
    title: 'Construction, Rénovation & Ouvrages d\'Art',
    img: '/images/genie-civil.jpg',
    desc: 'Maîtrise complète de la chaîne constructive : étude de sol, fondations, gros œuvre béton armé, réhabilitation d\'immeubles, voiries urbaines et hangars logistiques.',
    points: [
      'Villas duplex de standing & immeubles commerciaux R+4 à R+10',
      'Génie civil, VRD, dallages industriels haute résistance',
      'Conducteurs de travaux assermentés et respect des délais'
    ],
    sector: 'Projet Construction / Rénovation BTP',
    btnLabel: 'Étudier mon projet BTP'
  },
  {
    id: 5,
    category: 'btp',
    badge: 'Showroom & Matériaux',
    badgeColor: 'bg-emerald-500 text-white',
    title: 'Matériaux BTP, Carreaux & Sanitaires',
    img: '/images/carreaux-sanitaires.jpg',
    desc: 'Comptoir d\'approvisionnement en gros et détail : carrelage grand format espagnol & italien, faïence, équipements sanitaires design, ciment CPJ 42.5 et fer à béton certifié.',
    points: [
      'Carreaux 60x60, 60x120, grès cérame poli et marbre',
      'Sanitaires complets, vasques suspendues, douches italiennes',
      'Approvisionnement direct par camions-bennes sur chantier'
    ],
    sector: 'Matériaux de Construction, Carreaux & Sanitaires',
    btnLabel: 'Demander un devis matériaux'
  },
  {
    id: 6,
    category: 'logistique',
    badge: 'Fret & Transit Sous-Régional',
    badgeColor: 'bg-brandOrange-500 text-white',
    title: 'Import-Export & Transport de Marchandises',
    img: '/images/fret-routier.jpg',
    desc: 'Maillon essentiel entre le Port Autonome d\'Abidjan et les hinterlands d\'Afrique de l\'Ouest. Camions porte-conteneurs 20\'/40\', stockage sous douane et escortes sécurisées.',
    points: [
      'Traction conteneurs FCL/LCL et vrac portuaire',
      'Convois exceptionnels & transport d\'engins lourds',
      'Déclaration douanière en ligne & suivi GPS 24/7'
    ],
    sector: 'Import-Export & Transport Logistique',
    btnLabel: 'Planifier une expédition'
  }
]

const filteredPoles = computed(() => {
  if (selectedCategory.value === 'all') return poles
  return poles.filter(p => p.category === selectedCategory.value)
})
</script>

<template>
  <section id="poles" class="py-20 sm:py-28 bg-slate-100 text-slate-900 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- En-tête -->
      <div class="text-center max-w-3xl mx-auto mb-12">
        <span class="text-brandOrange-600 font-heading font-bold text-xs uppercase tracking-[0.2em]">
          Catalogue des Solutions
        </span>
        <h2 class="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-navy-950 mt-2 mb-4">
          Nos 6 Pôles d'Excellence en Détail
        </h2>
        <p class="text-slate-600 text-base sm:text-lg">
          Filtrez par secteur pour découvrir nos prestations complètes, nos équipements de pointe et nos garanties professionnelles.
        </p>
      </div>

      <!-- Boutons de filtrage dynamique -->
      <div class="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12" role="tablist">
        <button 
          v-for="cat in categories" 
          :key="cat.id"
          type="button"
          @click="selectedCategory = cat.id"
          :class="selectedCategory === cat.id 
            ? 'bg-navy-900 text-gold-400 shadow-md border-transparent' 
            : 'bg-white text-navy-900 border-slate-300 hover:border-navy-900'"
          class="px-5 py-2.5 rounded-xl font-heading font-bold text-xs sm:text-sm border transition-all"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- Grille de 6 Cartes Complètes avec Photos HD -->
      <div id="poles-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article 
          v-for="pole in filteredPoles" 
          :key="pole.id"
          class="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-slate-200 transition-all duration-300 flex flex-col justify-between group"
        >
          <div>
            <div class="relative h-60 overflow-hidden bg-navy-900">
              <img
                :src="assetUrl(pole.img)"
                :alt="pole.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/20 to-transparent"></div>
              <span 
                class="absolute top-4 left-4 px-3 py-1 rounded-lg font-heading font-bold text-xs uppercase tracking-wide"
                :class="pole.badgeColor"
              >
                {{ pole.badge }}
              </span>
              <h3 class="absolute bottom-4 left-4 right-4 font-heading font-black text-xl text-white">
                {{ pole.title }}
              </h3>
            </div>
            <div class="p-6">
              <p class="text-slate-600 text-sm leading-relaxed mb-4">
                {{ pole.desc }}
              </p>
              <ul class="space-y-2 text-sm text-navy-950 font-semibold mb-6">
                <li v-for="(pt, idx) in pole.points" :key="idx" class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full" :class="idx % 2 === 0 ? 'bg-brandOrange-500' : 'bg-gold-500'"></span>
                  <span>{{ pt }}</span>
                </li>
              </ul>
            </div>
          </div>
          <div class="p-6 pt-0">
            <button 
              type="button"
              @click="openQuoteModal(pole.sector)" 
              class="w-full py-3.5 px-4 rounded-xl bg-navy-900 hover:bg-brandOrange-500 text-white font-heading font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <span>{{ pole.btnLabel }}</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>
