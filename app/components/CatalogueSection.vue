<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()

const activeTab = ref<'neufs' | 'occasion'>('neufs')

interface VehicleItem {
  name: string
  category: string
  price: string
  type: string
  specs: string[]
  badge: string
  img: string
}

const vehiclesData = ref<{ neufs: VehicleItem[]; occasion: VehicleItem[] }>({
  neufs: [
    {
      name: 'Toyota Land Cruiser Prado TXL',
      category: 'SUV 4x4 Prestige • Neuf 0 km',
      price: '48 500 000 FCFA',
      type: 'neufs',
      specs: ['Boîte Automatique', 'Diesel 2.8L Turbo', '7 Places Cuir', 'Garantie 3 ans'],
      badge: 'Neuf 0 km • En Stock',
      img: '/images/toyota-prado.jpg'
    },
    {
      name: 'Mitsubishi L200 Double Cabine',
      category: 'Pick-Up Tout-Terrain & Chantier',
      price: '24 900 000 FCFA',
      type: 'neufs',
      specs: ['4x4 Enclenchable', 'Turbo Diesel 2.4L', 'Benne Renforcée', 'Climatisation'],
      badge: 'Neuf 0 km • Robuste',
      img: '/images/mitsubishi-l200.jpg'
    },
    {
      name: 'Hyundai Tucson Executive 2024',
      category: 'SUV Urbain & Direction',
      price: '22 500 000 FCFA',
      type: 'neufs',
      specs: ['Boîte Auto 8 rapports', 'Essence 2.0L', 'Caméra 360°', 'Toit Panoramique'],
      badge: 'Neuf 0 km • Prestige',
      img: '/images/hyundai-tucson.jpg'
    }
  ],
  occasion: [
    {
      name: 'Toyota Hilux Revo 2022',
      category: 'Pick-Up 4x4 • Occasion Certifiée',
      price: '16 800 000 FCFA',
      type: 'occasion',
      specs: ['42 000 km réels', 'Diesel D-4D', 'Contrôle 120 points', 'Entretien Concession'],
      badge: 'Certifié 120 Pts • Garanti',
      img: '/images/toyota-hilux.jpg'
    },
    {
      name: 'Mercedes-Benz GLC 300 4MATIC',
      category: 'SUV Premium de Direction',
      price: '23 500 000 FCFA',
      type: 'occasion',
      specs: ['54 000 km', 'Automatique 9G-Tronic', 'Intérieur Cuir Brun', 'Toit Ouvrant'],
      badge: 'Occasion Premium • 12 mois',
      img: '/images/mercedes-glc.jpg'
    },
    {
      name: 'Kia Sportage GT-Line 2021',
      category: 'SUV Familial & Urbain',
      price: '13 900 000 FCFA',
      type: 'occasion',
      specs: ['61 500 km', 'Automatique', 'Climatisation Bi-zone', 'Prêt à immatriculer'],
      badge: 'Certifié • Très Bon État',
      img: '/images/kia-sportage.jpg'
    }
  ]
})

onMounted(async () => {
  try {
    const res = await $fetch<{ vehicles: VehicleItem[] }>('/api/vehicles')
    if (res.vehicles && res.vehicles.length) {
      vehiclesData.value.neufs = res.vehicles.filter(v => v.type === 'neufs')
      vehiclesData.value.occasion = res.vehicles.filter(v => v.type === 'occasion')
    }
  } catch (err) {
    console.error('Erreur chargement véhicules:', err)
  }
})

function reserveVehicle(name: string) {
  openQuoteModal(
    'Achat Véhicule Neuf ou Occasion',
    `Bonjour LES LIENS SOUDÉS, je souhaite vérifier la disponibilité et recevoir une cotation complète pour le véhicule : ${name}.`
  )
}
</script>

<template>
  <section id="catalogue" class="py-20 sm:py-28 bg-lightBg text-slate-900 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- En-tête + Onglets -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <span class="inline-block px-3.5 py-1.5 rounded-lg bg-navy-900 text-gold-400 font-heading font-bold text-xs uppercase tracking-[0.2em] mb-3">
            Concession &amp; Parc Automobile
          </span>
          <h2 class="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-navy-950">
            Votre Prochain Véhicule est Déjà en Route
          </h2>
          <p class="mt-3 text-slate-600 text-base sm:text-lg max-w-2xl">
            Véhicules neufs zéro kilomètre ou occasions certifiées 120 points. Importation personnalisée sur commande avec dédouanement et formalités administratives garanties.
          </p>
        </div>

        <!-- Onglets interactifs Neufs / Occasion -->
        <div class="inline-flex p-1.5 rounded-2xl bg-white shadow-md border border-slate-200 self-start lg:self-auto" role="tablist">
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'neufs'"
            @click="activeTab = 'neufs'"
            :class="activeTab === 'neufs' 
              ? 'bg-navy-900 text-gold-400 shadow-sm' 
              : 'text-slate-600 hover:text-navy-950'"
            class="px-6 py-3 rounded-xl font-heading font-bold text-sm transition-all"
          >
            Véhicules Neufs (0 km)
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'occasion'"
            @click="activeTab = 'occasion'"
            :class="activeTab === 'occasion' 
              ? 'bg-navy-900 text-gold-400 shadow-sm' 
              : 'text-slate-600 hover:text-navy-950'"
            class="px-6 py-3 rounded-xl font-heading font-bold text-sm transition-all"
          >
            Occasion Certifiée (120 points)
          </button>
        </div>
      </div>

      <!-- Grille dynamique des véhicules -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article 
          v-for="car in vehiclesData[activeTab]" 
          :key="car.name"
          class="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-slate-200 transition-all duration-300 flex flex-col justify-between group"
        >
          <div>
            <div class="relative h-56 overflow-hidden bg-slate-900">
              <img
                :src="assetUrl(car.img)"
                :alt="car.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-navy-950/90 text-gold-400 text-xs font-heading font-bold tracking-wide shadow">
                {{ car.badge }}
              </span>
            </div>
            <div class="p-6">
              <p class="text-xs font-bold uppercase tracking-wider text-brandOrange-600">{{ car.category }}</p>
              <h3 class="font-heading font-black text-xl text-navy-950 mt-1">{{ car.name }}</h3>
              <div class="flex flex-wrap gap-2 mt-4">
                <span 
                  v-for="s in car.specs" 
                  :key="s" 
                  class="px-2.5 py-1 rounded-md bg-lightBg text-slate-700 text-xs font-semibold border border-slate-200"
                >
                  {{ s }}
                </span>
              </div>
            </div>
          </div>
          <div class="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <div>
              <span class="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Tarif indicatif</span>
              <span class="font-heading font-black text-lg text-navy-900">{{ car.price }}</span>
            </div>
            <button 
              type="button"
              @click="reserveVehicle(car.name)" 
              class="px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-brandOrange-500 text-white font-heading font-bold text-xs tracking-wide transition-colors"
            >
              Réserver
            </button>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>
