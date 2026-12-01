<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()

const statsRef = ref<HTMLElement | null>(null)
const count1 = ref(145)
const count2 = ref(68)
const count3 = ref(320)
const count4 = ref(98)

const materials = [
  'Fer à béton FeE500',
  'Ciment CPJ 42.5',
  'Carreaux 60x60 & 60x120',
  'Sanitaires design & Vasques',
  'Agglos & Briques de terre',
  'Tôles bac alu & Charpentes',
  'Peinture & Étanchéité',
  'Outillage pro & Postes à souder'
]

onMounted(async () => {
  try {
    const res = await $fetch<{ stats: { chantiersLivres: number; enginsTP: number; vehiculesImmatricules: number; satisfactionClients: number } }>('/api/stats')
    if (res.stats) {
      count1.value = res.stats.chantiersLivres
      count2.value = res.stats.enginsTP
      count3.value = res.stats.vehiculesImmatricules
      count4.value = res.stats.satisfactionClients
    }
  } catch (e) {
    console.error('Erreur chargement stats:', e)
  }

  if (!statsRef.value) return

  let hasAnimated = false
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasAnimated) {
      hasAnimated = true
      animateValue(count1, count1.value, 1800)
      animateValue(count2, count2.value, 1600)
      animateValue(count3, count3.value, 2000)
      animateValue(count4, count4.value, 1500)
    }
  }, { threshold: 0.25 })

  observer.observe(statsRef.value)
})

function animateValue(targetRef: any, endValue: number, duration: number) {
  const start = performance.now()
  function step(now: number) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const easeOut = 1 - Math.pow(1 - progress, 3)
    targetRef.value = Math.floor(easeOut * endValue)
    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      targetRef.value = endValue
    }
  }
  requestAnimationFrame(step)
}
</script>

<template>
  <section id="construction" class="py-20 sm:py-28 bg-navy-950 text-white relative overflow-hidden border-t border-white/10">
    <div class="absolute -right-24 bottom-0 w-96 h-96 rounded-full bg-brandOrange-500/10 blur-[120px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
        
        <div class="lg:col-span-6 space-y-6">
          <span class="inline-block px-3.5 py-1.5 rounded-lg bg-brandOrange-500/15 border border-brandOrange-500/35 text-brandOrange-500 font-heading font-bold text-xs uppercase tracking-[0.2em]">
            Pôle BTP, Construction &amp; Soudure
          </span>
          <h2 class="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
            Du Fer à Béton au Dernier Étage : Forger et Bâtir l'Avenir
          </h2>
          <p class="text-slate-300 text-base sm:text-lg leading-relaxed">
            Notre division BTP incarne la force et la solidité de nos engagements : structures en béton armé, ouvrages métalliques, ferronnerie d'art et approvisionnement en gros de carreaux contemporains et sanitaires.
          </p>

          <!-- Badges des matériaux -->
          <div>
            <p class="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3">Matériaux et équipements certifiés en stock :</p>
            <div class="flex flex-wrap gap-2.5">
              <span 
                v-for="mat in materials" 
                :key="mat" 
                class="px-3.5 py-1.5 rounded-full bg-navy-900 border border-white/15 text-xs text-slate-200 font-medium hover:border-gold-500 hover:text-gold-400 transition-colors"
              >
                {{ mat }}
              </span>
            </div>
          </div>

          <div class="pt-2">
            <button 
              type="button"
              @click="openQuoteModal('Matériaux de Construction, Carreaux & Sanitaires')" 
              class="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-brandOrange-500 to-gold-500 text-navy-950 font-heading font-black text-sm shadow-lg shadow-brandOrange-500/25 hover:brightness-110 transition-all"
            >
              <span>Soumettre un Devis Matériaux ou Chantier</span>
            </button>
          </div>
        </div>

        <!-- Carte de Présentation du LOGO OFFICIEL BTP & SOUDURE -->
        <div class="lg:col-span-6 flex flex-col items-center justify-center">
          <div class="relative w-full max-w-md rounded-3xl p-6 bg-gradient-to-b from-navy-900 via-navy-850 to-navy-950 border border-gold-500/40 shadow-2xl flex flex-col items-center text-center group">
            
            <div class="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full p-2 bg-gradient-to-br from-gold-400 via-brandOrange-500 to-navy-900 shadow-[0_0_50px_rgba(255,122,26,0.25)] mb-4 group-hover:scale-105 transition-transform">
              <img 
                :src="assetUrl('/logo_les_liens_soude_btp.jpg')" 
                alt="Logo Officiel Les Liens Soudé BTP Construction" 
                class="w-full h-full rounded-full object-cover shadow-inner"
              />
            </div>

            <span class="text-xs uppercase font-heading font-extrabold text-gold-400 tracking-[0.2em] mb-1">
              Label Qualité BTP &amp; Génie Civil
            </span>
            <h3 class="font-heading font-black text-2xl text-white">
              LES LIENS SOUDÉ
            </h3>
            <p class="text-xs text-slate-300 mt-2 max-w-sm">
              Ingénieurs assermentés, conducteurs de travaux et artisans soudeurs qualifiés pour la réalisation de vos ouvrages d'art et résidences d'exception.
            </p>
          </div>
        </div>

      </div>

      <!-- Compteurs Statistiques Animés -->
      <div ref="statsRef" class="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-10 rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-navy-900 border border-gold-500/25 shadow-xl">
        <div class="text-center p-2">
          <div class="font-heading font-black text-3xl sm:text-5xl text-gold-400">
            <span>{{ count1 }}</span>+
          </div>
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300 mt-2">Chantiers BTP Livrés</p>
        </div>
        <div class="text-center p-2">
          <div class="font-heading font-black text-3xl sm:text-5xl text-white">
            <span>{{ count2 }}</span>
          </div>
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300 mt-2">Camions &amp; Engins TP</p>
        </div>
        <div class="text-center p-2">
          <div class="font-heading font-black text-3xl sm:text-5xl text-brandOrange-500">
            <span>{{ count3 }}</span>+
          </div>
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300 mt-2">Véhicules Immatriculés</p>
        </div>
        <div class="text-center p-2">
          <div class="font-heading font-black text-3xl sm:text-5xl text-sky-400">
            <span>{{ count4 }}</span>%
          </div>
          <p class="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300 mt-2">Satisfaction Clients</p>
        </div>
      </div>

    </div>
  </section>
</template>
