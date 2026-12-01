<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { openQuoteModal } = useSiteModal()
const assetUrl = useAssetUrl()

const currentLogo = ref<'logistique' | 'btp'>('logistique')
const canvasRef = ref<HTMLCanvasElement | null>(null)

function switchLogo(type: 'logistique' | 'btp') {
  currentLogo.value = type
}

function toggleNextLogo() {
  currentLogo.value = currentLogo.value === 'logistique' ? 'btp' : 'logistique'
}

let cleanupAnimation: (() => void) | null = null

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = 0
  let height = 0
  let particles: Array<{
    x: number
    y: number
    vx: number
    vy: number
    radius: number
    isGold: boolean
    color: string
    glow: string
  }> = []

  const mouse = { x: null as number | null, y: null as number | null, radius: 170 }
  let animationId = 0

  function resize() {
    if (!canvas || !canvas.parentElement) return
    const rect = canvas.parentElement.getBoundingClientRect()
    width = canvas.width = rect.width
    height = canvas.height = rect.height
    initParticles()
  }

  function initParticles() {
    const count = Math.min(90, Math.max(35, Math.floor((width * height) / 15000)))
    particles = []
    for (let i = 0; i < count; i++) {
      const isGold = i % 3 === 0
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        radius: isGold ? Math.random() * 1.8 + 1.3 : Math.random() * 1.5 + 1.0,
        isGold: isGold,
        color: isGold ? 'rgba(243, 182, 43, 0.9)' : 'rgba(56, 189, 248, 0.8)',
        glow: isGold ? '#F3B62B' : '#38BDF8'
      })
    }
  }

  function onMouseMove(e: MouseEvent) {
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    } else {
      mouse.x = null
      mouse.y = null
    }
  }

  function onMouseLeave() {
    mouse.x = null
    mouse.y = null
  }

  function animate() {
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    const maxDist = width < 640 ? 100 : 145

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      p.x += p.vx
      p.y += p.vy

      if (p.x < 0 || p.x > width) p.vx *= -1
      if (p.y < 0 || p.y > height) p.vy *= -1

      // Répulsion curseur
      if (mouse.x !== null && mouse.y !== null) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius
          p.x += (dx / dist) * force * 1.1
          p.y += (dy / dist) * force * 1.1
        }
      }

      // Liens de soudure
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j]
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y)

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.42
          const grad = ctx.createLinearGradient(p.x, p.y, p2.x, p2.y)
          grad.addColorStop(0, p.isGold ? `rgba(243, 182, 43, ${alpha})` : `rgba(56, 189, 248, ${alpha})`)
          grad.addColorStop(1, p2.isGold ? `rgba(255, 122, 26, ${alpha})` : `rgba(37, 99, 235, ${alpha})`)

          ctx.beginPath()
          ctx.strokeStyle = grad
          ctx.lineWidth = (p.isGold && p2.isGold) ? 1.3 : 0.85
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p2.x, p2.y)
          ctx.stroke()
        }
      }

      // Dessin du nœud
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
      ctx.fillStyle = p.color
      ctx.shadowBlur = 8
      ctx.shadowColor = p.glow
      ctx.fill()
      ctx.shadowBlur = 0
    }

    animationId = requestAnimationFrame(animate)
  }

  window.addEventListener('resize', resize)
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseleave', onMouseLeave)
  resize()
  animate()

  cleanupAnimation = () => {
    cancelAnimationFrame(animationId)
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('mouseleave', onMouseLeave)
  }
})

onUnmounted(() => {
  if (cleanupAnimation) cleanupAnimation()
})
</script>

<template>
  <section id="accueil" class="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 sm:pt-32 lg:pt-28 pb-16 overflow-hidden hero-radial-bg">
    <!-- Grille technique -->
    <div class="absolute inset-0 tech-grid-overlay pointer-events-none"></div>

    <!-- Canvas interactif : Réseau de particules et connexions de soudure lumineuse -->
    <canvas ref="canvasRef" class="absolute inset-0 w-full h-full pointer-events-none z-0"></canvas>

    <!-- Halo d'ambiance -->
    <div class="absolute right-[5%] lg:right-[12%] top-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full bg-blue-600/25 blur-[100px] animate-pulse-glow pointer-events-none"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        <!-- Colonne Gauche : Accroche & Vision de l'Entreprise -->
        <div class="lg:col-span-7 text-center lg:text-left space-y-6">
          <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-navy-900/90 border border-gold-500/40 shadow-md">
            <span class="w-2.5 h-2.5 rounded-full bg-brandOrange-500 animate-ping"></span>
            <span class="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
              Votre Partenaire de Confiance dans le Monde Entier
            </span>
          </div>

          <div class="space-y-3">
            <p class="font-heading font-extrabold text-gold-500 text-lg sm:text-xl tracking-[0.16em] uppercase">
              LES LIENS SOUDÉS
            </p>
            <h1 class="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] tracking-tight">
              Chaque lien <span class="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-500 to-brandOrange-500">soudé</span> porte le monde.
            </h1>
          </div>

          <p class="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            De l'approvisionnement maritime et aérien international jusqu'au chantier final : négoce automobile, mobilité urbaine VTC &amp; autocars interurbains, fret routier lourd, chantiers BTP et distribution de carreaux et sanitaires d'exception.
          </p>

          <!-- Badges des 5 Pôles du Logo Officiel -->
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
            <span class="px-3 py-1 rounded-lg bg-navy-900/80 border border-gold-500/40 text-[11px] font-semibold text-gold-400 flex items-center gap-1.5 shadow-sm">
              🚢 Export / Import
            </span>
            <span class="px-3 py-1 rounded-lg bg-navy-900/80 border border-gold-500/40 text-[11px] font-semibold text-gold-400 flex items-center gap-1.5 shadow-sm">
              ✈️ Fret Aérien
            </span>
            <span class="px-3 py-1 rounded-lg bg-navy-900/80 border border-gold-500/40 text-[11px] font-semibold text-gold-400 flex items-center gap-1.5 shadow-sm">
              🚛 Transport Routier
            </span>
            <span class="px-3 py-1 rounded-lg bg-navy-900/80 border border-gold-500/40 text-[11px] font-semibold text-gold-400 flex items-center gap-1.5 shadow-sm">
              📦 Entrepôt &amp; Stockage
            </span>
            <span class="px-3 py-1 rounded-lg bg-navy-900/80 border border-gold-500/40 text-[11px] font-semibold text-gold-400 flex items-center gap-1.5 shadow-sm">
              🚗 Vente de Véhicules
            </span>
            <span class="px-3 py-1 rounded-lg bg-navy-900/80 border border-brandOrange-500/50 text-[11px] font-semibold text-brandOrange-500 flex items-center gap-1.5 shadow-sm">
              🏗️ Construction &amp; BTP
            </span>
          </div>

          <!-- Boutons d'action -->
          <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <a href="#poles" class="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-black text-sm sm:text-base tracking-wide shadow-xl shadow-brandOrange-500/25 hover:brightness-110 transition-all flex items-center justify-center gap-2.5">
              <span>Explorer nos 6 Pôles d'Excellence</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
            </a>
            <button 
              type="button"
              @click="openQuoteModal('Partenariat ou Devis Général')" 
              class="w-full sm:w-auto px-8 py-4 rounded-xl bg-navy-900/90 hover:bg-navy-800 text-white border border-white/20 hover:border-gold-500/60 font-heading font-bold text-sm sm:text-base tracking-wide transition-all flex items-center justify-center gap-2"
            >
              <span>Contacter la Direction à Abidjan</span>
            </button>
          </div>

          <!-- Chiffres Clés Synthétisés -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 max-w-2xl mx-auto lg:mx-0 text-left">
            <div class="p-3 rounded-xl bg-navy-900/60 border border-white/5">
              <p class="font-heading font-black text-2xl sm:text-3xl text-gold-400">+320</p>
              <p class="text-xs text-slate-300 mt-0.5">Véhicules &amp; Flotte VTC</p>
            </div>
            <div class="p-3 rounded-xl bg-navy-900/60 border border-white/5">
              <p class="font-heading font-black text-2xl sm:text-3xl text-brandOrange-500">100%</p>
              <p class="text-xs text-slate-300 mt-0.5">Transit &amp; Dédouanement</p>
            </div>
            <div class="p-3 rounded-xl bg-navy-900/60 border border-white/5">
              <p class="font-heading font-black text-2xl sm:text-3xl text-gold-400">+145</p>
              <p class="text-xs text-slate-300 mt-0.5">Chantiers BTP Réalisés</p>
            </div>
            <div class="p-3 rounded-xl bg-navy-900/60 border border-white/5">
              <p class="font-heading font-black text-2xl sm:text-3xl text-sky-400">24/7</p>
              <p class="text-xs text-slate-300 mt-0.5">Suivi Flotte Satellitaire</p>
            </div>
          </div>
        </div>

        <!-- Colonne Droite : Vitrine Interactive des Deux Logos Officiels -->
        <div class="lg:col-span-5 flex flex-col items-center justify-center">
          
          <!-- Sélecteur interactif des 2 logos d'entreprise -->
          <div class="flex items-center gap-2 p-1.5 rounded-2xl bg-navy-900/90 border border-gold-500/40 shadow-xl mb-6 backdrop-blur-md">
            <button 
              type="button"
              @click="switchLogo('logistique')" 
              :class="currentLogo === 'logistique' 
                ? 'bg-gold-500 text-navy-950 shadow-md' 
                : 'text-slate-300 hover:text-white'"
              class="px-4 py-2 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all"
            >
              🌐 Pôle Logistique &amp; Fret
            </button>
            <button 
              type="button"
              @click="switchLogo('btp')" 
              :class="currentLogo === 'btp' 
                ? 'bg-gold-500 text-navy-950 shadow-md' 
                : 'text-slate-300 hover:text-white'"
              class="px-4 py-2 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all"
            >
              🏗️ Pôle BTP &amp; Construction
            </button>
          </div>

          <div class="relative w-80 h-80 sm:w-[420px] sm:h-[420px] flex items-center justify-center">

            <!-- Orbite externe bleutée -->
            <div class="absolute inset-0 rounded-full orbital-outer-ring animate-spin-reverse-slower pointer-events-none">
              <span class="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-sky-400 shadow-[0_0_14px_#38bdf8]"></span>
              <span class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold-500 shadow-[0_0_12px_#F3B62B]"></span>
            </div>

            <!-- Anneau orbital doré en pointillés -->
            <div class="absolute inset-5 sm:inset-7 rounded-full orbital-dashed-ring animate-spin-slow pointer-events-none">
              <span class="absolute top-1/2 -left-2 -translate-y-1/2 w-4 h-4 rounded-full bg-gold-400 shadow-[0_0_18px_#F3B62B]"></span>
              <span class="absolute top-1/2 -right-2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-brandOrange-500 shadow-[0_0_18px_#FF7A1A]"></span>
            </div>

            <!-- Médaillon / Sceau Central Flottant avec le LOGO OFFICIEL RÉEL -->
            <div 
              @click="toggleNextLogo" 
              class="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-b from-navy-800 via-navy-900 to-navy-950 border-2 border-gold-500 shadow-[0_0_65px_rgba(11,26,58,0.95),0_0_35px_rgba(243,182,43,0.35)] flex items-center justify-center animate-float-seal overflow-hidden group cursor-pointer" 
              title="Cliquez pour permuter de pôle (Logistique / BTP)"
            >
              <!-- Image 1 : Logo Officiel Logistique, Fret, Véhicules & Import-Export -->
              <img 
                v-show="currentLogo === 'logistique'"
                :src="assetUrl('/logo_les_liens_soude_logistique (2).jpg')" 
                alt="Logo Officiel Les Liens Soudé Logistique" 
                class="w-full h-full rounded-full object-cover transition-all duration-700 scale-100"
              />

              <!-- Image 2 : Logo Officiel BTP, Soudure & Construction -->
              <img 
                v-show="currentLogo === 'btp'"
                :src="assetUrl('/logo_les_liens_soude_btp.jpg')" 
                alt="Logo Officiel Les Liens Soudé BTP Construction" 
                class="w-full h-full rounded-full object-cover transition-all duration-700 scale-100"
              />

              <!-- Overlay interactif au survol -->
              <div class="absolute inset-0 bg-navy-950/75 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-5 text-center">
                <span class="text-xs font-heading font-black text-gold-400 uppercase tracking-widest">Sceau Officiel Déposé</span>
                <span class="text-xs text-white font-semibold mt-1">
                  {{ currentLogo === 'logistique' ? 'Pôle Logistique & Fret International' : 'Pôle BTP, Construction & Soudure' }}
                </span>
                <span class="text-[10px] text-slate-300 mt-2 px-2.5 py-1 rounded-full bg-gold-500/20 border border-gold-500/40">Cliquez pour permuter</span>
              </div>
            </div>

          </div>

          <p class="text-xs text-slate-400 mt-3 text-center">
            Les deux divisions d'excellence certifiées de <strong>LES LIENS SOUDÉS</strong>
          </p>
        </div>

      </div>
    </div>
  </section>
</template>
