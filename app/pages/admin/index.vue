<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface QuoteLead {
  id: string
  createdAt: string
  name: string
  phone: string
  email?: string
  sector: string
  message: string
  status: 'NOUVEAU' | 'EN_COURS' | 'DEVIS_ENVOYE' | 'GAGNE' | 'CLASSE'
  notes?: string
}

interface Vehicle {
  id: string
  name: string
  category: string
  price: string
  type: 'neufs' | 'occasion'
  specs: string[]
  badge: string
  img: string
  inStock: boolean
}

interface SiteStats {
  chantiersLivres: number
  enginsTP: number
  vehiculesImmatricules: number
  satisfactionClients: number
}

const user = ref<{ name: string; email: string; role: string } | null>(null)
const assetUrl = useAssetUrl()
const currentTab = ref<'dashboard' | 'quotes' | 'vehicles' | 'stats'>('dashboard')
const isLoading = ref(true)

const quotes = ref<QuoteLead[]>([])
const vehicles = ref<Vehicle[]>([])
const stats = ref<SiteStats>({
  chantiersLivres: 145,
  enginsTP: 68,
  vehiculesImmatricules: 320,
  satisfactionClients: 98
})

// Filtres Devis
const searchFilter = ref('')
const statusFilter = ref('TOUS')
const sectorFilter = ref('TOUS')

// Modale Véhicule
const isVehicleModalOpen = ref(false)
const vehicleForm = ref<Partial<Vehicle>>({
  id: '',
  name: '',
  category: 'SUV 4x4',
  price: '',
  type: 'neufs',
  specs: [],
  badge: 'Neuf 0 km',
  img: '/images/toyota-prado.jpg',
  inStock: true
})
const vehicleSpecsInput = ref('')

// Toast admin feedback
const adminToast = ref<string | null>(null)
function showToast(msg: string) {
  adminToast.value = msg
  setTimeout(() => {
    adminToast.value = null
  }, 3500)
}

// Vérification de session
onMounted(async () => {
  try {
    const sessionRes = await $fetch<{ authenticated: boolean; user: any }>('/api/admin/me')
    if (sessionRes.authenticated) {
      user.value = sessionRes.user
      await loadData()
    } else {
      navigateTo('/admin/login')
    }
  } catch {
    navigateTo('/admin/login')
  } finally {
    isLoading.value = false
  }
})

async function loadData() {
  try {
    const [quotesRes, vehiclesRes, statsRes] = await Promise.all([
      $fetch<{ quotes: QuoteLead[] }>('/api/admin/quotes'),
      $fetch<{ vehicles: Vehicle[] }>('/api/admin/vehicles'),
      $fetch<{ stats: SiteStats }>('/api/admin/stats')
    ])
    quotes.value = quotesRes.quotes || []
    vehicles.value = vehiclesRes.vehicles || []
    if (statsRes.stats) {
      stats.value = statsRes.stats
    }
  } catch (error) {
    console.error('Erreur de chargement des données:', error)
  }
}

async function handleLogout() {
  try {
    await $fetch('/api/admin/logout', { method: 'POST' })
    navigateTo('/admin/login')
  } catch {
    navigateTo('/admin/login')
  }
}

// Actions Leads
async function updateQuoteStatus(quote: QuoteLead, newStatus: any) {
  try {
    quote.status = newStatus
    await $fetch('/api/admin/quotes', {
      method: 'PATCH',
      body: { id: quote.id, status: newStatus }
    })
    showToast(`Statut mis à jour : ${newStatus}`)
  } catch {
    showToast('Erreur lors de la mise à jour du statut.')
  }
}

async function deleteQuote(id: string) {
  if (!confirm('Confirmez-vous la suppression de cette demande de devis ?')) return
  try {
    await $fetch(`/api/admin/quotes?id=${id}`, { method: 'DELETE' })
    quotes.value = quotes.value.filter(q => q.id !== id)
    showToast('Demande supprimée avec succès.')
  } catch {
    showToast('Erreur lors de la suppression.')
  }
}

function getWhatsAppUrl(lead: QuoteLead) {
  const cleanPhone = lead.phone.replace(/[^0-9]/g, '')
  const text = `Bonjour ${lead.name}, suite à votre demande sur le site officiel de LES LIENS SOUDÉS concernant le pôle "${lead.sector}", notre équipe commerciale d'Abidjan est à votre disposition.`
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
}

// Filtres calculés
const filteredQuotes = computed(() => {
  return quotes.value.filter(q => {
    const matchesSearch = !searchFilter.value || 
      q.name.toLowerCase().includes(searchFilter.value.toLowerCase()) ||
      q.phone.includes(searchFilter.value) ||
      (q.email && q.email.toLowerCase().includes(searchFilter.value.toLowerCase())) ||
      q.message.toLowerCase().includes(searchFilter.value.toLowerCase())

    const matchesStatus = statusFilter.value === 'TOUS' || q.status === statusFilter.value
    const matchesSector = sectorFilter.value === 'TOUS' || q.sector === sectorFilter.value

    return matchesSearch && matchesStatus && matchesSector
  })
})

// Actions Véhicules
function openCreateVehicleModal() {
  vehicleForm.value = {
    id: `veh-${Date.now()}`,
    name: '',
    category: 'SUV 4x4 Prestige',
    price: '25 000 000 FCFA',
    type: 'neufs',
    badge: 'Neuf 0 km • En Stock',
    img: '/images/toyota-prado.jpg',
    inStock: true
  }
  vehicleSpecsInput.value = 'Boîte Automatique, Diesel, Climatisation, Caméra de recul'
  isVehicleModalOpen.value = true
}

function openEditVehicleModal(v: Vehicle) {
  vehicleForm.value = { ...v }
  vehicleSpecsInput.value = (v.specs || []).join(', ')
  isVehicleModalOpen.value = true
}

async function saveVehicle() {
  try {
    const specsArray = vehicleSpecsInput.value
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)

    const payload = {
      ...vehicleForm.value,
      specs: specsArray
    }

    const res = await $fetch<{ success: boolean; vehicle: Vehicle }>('/api/admin/vehicles', {
      method: 'POST',
      body: payload
    })

    if (res.success) {
      const idx = vehicles.value.findIndex(v => v.id === res.vehicle.id)
      if (idx >= 0) {
        vehicles.value[idx] = res.vehicle
      } else {
        vehicles.value.unshift(res.vehicle)
      }
      isVehicleModalOpen.value = false
      showToast('Véhicule enregistré avec succès.')
    }
  } catch {
    showToast('Erreur lors de l\'enregistrement du véhicule.')
  }
}

async function deleteVehicle(id: string) {
  if (!confirm('Supprimer définitivement ce véhicule du catalogue ?')) return
  try {
    await $fetch(`/api/admin/vehicles?id=${id}`, { method: 'DELETE' })
    vehicles.value = vehicles.value.filter(v => v.id !== id)
    showToast('Véhicule retiré du catalogue.')
  } catch {
    showToast('Erreur lors de la suppression.')
  }
}

// Mise à jour Chiffres Clés
async function saveStats() {
  try {
    await $fetch('/api/admin/stats', {
      method: 'POST',
      body: stats.value
    })
    showToast('Chiffres clés mis à jour sur le site public !')
  } catch {
    showToast('Erreur lors de la mise à jour.')
  }
}
</script>

<template>
  <div v-if="!isLoading" class="min-h-screen bg-navy-950 text-slate-100 flex flex-col font-body">
    <!-- Barre Supérieure Administration -->
    <header class="bg-navy-900 border-b border-white/10 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        <div class="flex items-center gap-3.5">
          <div class="w-10 h-10 rounded-full p-0.5 bg-gradient-to-br from-gold-400 to-brandOrange-500 shrink-0 shadow-md">
            <img 
              :src="assetUrl('/logo_les_liens_soude_logistique (2).jpg')" 
              alt="Logo" 
              class="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-heading font-black text-white text-base tracking-wide">
                LES LIENS SOUDÉS
              </span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-gold-500/20 text-gold-400 border border-gold-500/30 uppercase">
                Back-Office
              </span>
            </div>
            <p class="text-[11px] text-slate-400">Direction &amp; Pilotage Commercial Abidjan</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <NuxtLink 
            to="/" 
            target="_blank"
            class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300 transition-colors"
          >
            <span>Voir le site public</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          </NuxtLink>

          <button 
            type="button"
            @click="handleLogout"
            class="px-3.5 py-1.5 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-200 text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
            <span>Déconnexion</span>
          </button>
        </div>
      </div>

      <!-- Navigation par Onglets -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-2 sm:gap-6 text-xs font-heading font-bold uppercase tracking-wider border-t border-white/5">
        <button 
          type="button"
          @click="currentTab = 'dashboard'"
          :class="currentTab === 'dashboard' ? 'text-gold-400 border-gold-400' : 'text-slate-400 hover:text-white border-transparent'"
          class="py-3 px-2 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <i class="fas fa-chart-line"></i>
          <span>Tableau de Bord</span>
        </button>

        <button 
          type="button"
          @click="currentTab = 'quotes'"
          :class="currentTab === 'quotes' ? 'text-gold-400 border-gold-400' : 'text-slate-400 hover:text-white border-transparent'"
          class="py-3 px-2 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <i class="fas fa-file-invoice-dollar"></i>
          <span>Demandes de Devis (CRM)</span>
          <span v-if="quotes.filter(q => q.status === 'NOUVEAU').length" class="px-1.5 py-0.2 rounded-full bg-brandOrange-500 text-navy-950 font-black text-[10px]">
            {{ quotes.filter(q => q.status === 'NOUVEAU').length }}
          </span>
        </button>

        <button 
          type="button"
          @click="currentTab = 'vehicles'"
          :class="currentTab === 'vehicles' ? 'text-gold-400 border-gold-400' : 'text-slate-400 hover:text-white border-transparent'"
          class="py-3 px-2 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <i class="fas fa-car"></i>
          <span>Catalogue Véhicules ({{ vehicles.length }})</span>
        </button>

        <button 
          type="button"
          @click="currentTab = 'stats'"
          :class="currentTab === 'stats' ? 'text-gold-400 border-gold-400' : 'text-slate-400 hover:text-white border-transparent'"
          class="py-3 px-2 border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap"
        >
          <i class="fas fa-sliders-h"></i>
          <span>Chiffres Clés du Site</span>
        </button>
      </div>
    </header>

    <!-- Corps Principal de l'Admin -->
    <main class="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
      
      <!-- Feedback Toast Notification -->
      <div 
        v-if="adminToast" 
        class="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl bg-gold-500 text-navy-950 font-heading font-bold text-xs shadow-2xl animate-bounce"
      >
        {{ adminToast }}
      </div>

      <!-- ============================================================ -->
      <!-- ONGLET 1 : TABLEAU DE BORD                                   -->
      <!-- ============================================================ -->
      <section v-if="currentTab === 'dashboard'" class="space-y-8">
        <!-- Cartes Statistiques Métiers -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="p-5 rounded-2xl bg-navy-900 border border-white/10 shadow-lg">
            <div class="flex items-center justify-between">
              <span class="text-xs uppercase font-bold text-slate-400">Total Demandes</span>
              <span class="w-8 h-8 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center text-sm">
                <i class="fas fa-inbox"></i>
              </span>
            </div>
            <p class="font-heading font-black text-3xl text-white mt-2">{{ quotes.length }}</p>
            <p class="text-[11px] text-slate-400 mt-1">Formulaires reçus sur le site</p>
          </div>

          <div class="p-5 rounded-2xl bg-navy-900 border border-brandOrange-500/30 shadow-lg">
            <div class="flex items-center justify-between">
              <span class="text-xs uppercase font-bold text-brandOrange-400">À Traiter</span>
              <span class="w-8 h-8 rounded-xl bg-brandOrange-500/20 text-brandOrange-400 flex items-center justify-center text-sm">
                <i class="fas fa-bell"></i>
              </span>
            </div>
            <p class="font-heading font-black text-3xl text-brandOrange-400 mt-2">
              {{ quotes.filter(q => q.status === 'NOUVEAU').length }}
            </p>
            <p class="text-[11px] text-slate-400 mt-1">Nouveaux leads sans relance</p>
          </div>

          <div class="p-5 rounded-2xl bg-navy-900 border border-white/10 shadow-lg">
            <div class="flex items-center justify-between">
              <span class="text-xs uppercase font-bold text-slate-400">Catalogue Auto</span>
              <span class="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center text-sm">
                <i class="fas fa-car-side"></i>
              </span>
            </div>
            <p class="font-heading font-black text-3xl text-white mt-2">{{ vehicles.length }}</p>
            <p class="text-[11px] text-slate-400 mt-1">
              {{ vehicles.filter(v => v.type === 'neufs').length }} Neufs • {{ vehicles.filter(v => v.type === 'occasion').length }} Occasions
            </p>
          </div>

          <div class="p-5 rounded-2xl bg-navy-900 border border-white/10 shadow-lg">
            <div class="flex items-center justify-between">
              <span class="text-xs uppercase font-bold text-slate-400">Chantiers BTP</span>
              <span class="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm">
                <i class="fas fa-hard-hat"></i>
              </span>
            </div>
            <p class="font-heading font-black text-3xl text-white mt-2">{{ stats.chantiersLivres }}+</p>
            <p class="text-[11px] text-slate-400 mt-1">Ouvrages livrés référencés</p>
          </div>
        </div>

        <!-- 5 Dernières Demandes Récentes -->
        <div class="bg-navy-900 rounded-2xl border border-white/10 p-6 shadow-xl">
          <div class="flex items-center justify-between mb-5">
            <div>
              <h3 class="font-heading font-bold text-lg text-white">Dernières Demandes de Cotation</h3>
              <p class="text-xs text-slate-400">Prospects récents ayant soumis un formulaire sur le site.</p>
            </div>
            <button 
              type="button"
              @click="currentTab = 'quotes'" 
              class="text-xs font-heading font-bold uppercase text-gold-400 hover:text-white transition-colors"
            >
              Voir tout le CRM &rarr;
            </button>
          </div>

          <div class="space-y-3">
            <div 
              v-for="lead in quotes.slice(0, 5)" 
              :key="lead.id" 
              class="p-4 rounded-xl bg-navy-950/80 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div class="space-y-1">
                <div class="flex items-center gap-2">
                  <span class="font-bold text-white text-sm">{{ lead.name }}</span>
                  <span class="text-xs text-slate-400">&bull; {{ lead.phone }}</span>
                  <span 
                    class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                    :class="lead.status === 'NOUVEAU' ? 'bg-brandOrange-500/20 text-brandOrange-400 border border-brandOrange-500/30' : 'bg-emerald-500/20 text-emerald-300'"
                  >
                    {{ lead.status }}
                  </span>
                </div>
                <p class="text-xs text-gold-400 font-semibold">{{ lead.sector }}</p>
                <p class="text-xs text-slate-300 line-clamp-1">{{ lead.message }}</p>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <a 
                  :href="getWhatsAppUrl(lead)" 
                  target="_blank"
                  class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <i class="fab fa-whatsapp"></i>
                  <span>WhatsApp</span>
                </a>
                <button 
                  type="button"
                  @click="currentTab = 'quotes'"
                  class="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-200 text-xs font-semibold transition-colors"
                >
                  Détails
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================================ -->
      <!-- ONGLET 2 : GESTION DES DEVIS (CRM)                          -->
      <!-- ============================================================ -->
      <section v-if="currentTab === 'quotes'" class="space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 class="font-heading font-black text-2xl text-white">Gestion des Demandes &amp; Leads</h2>
            <p class="text-xs text-slate-400">Consultez, filtrez et relancez vos clients directement par WhatsApp.</p>
          </div>

          <!-- Filtres -->
          <div class="flex flex-wrap items-center gap-2">
            <input 
              v-model="searchFilter"
              type="text" 
              placeholder="Rechercher nom, tél..." 
              class="px-3.5 py-2 rounded-xl bg-navy-900 border border-white/15 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold-500"
            />
            <select 
              v-model="statusFilter"
              class="px-3 py-2 rounded-xl bg-navy-900 border border-white/15 text-xs text-white focus:outline-none focus:border-gold-500"
            >
              <option value="TOUS">Tous les statuts</option>
              <option value="NOUVEAU">Nouveau</option>
              <option value="EN_COURS">En cours</option>
              <option value="DEVIS_ENVOYE">Devis envoyé</option>
              <option value="GAGNE">Gagné</option>
              <option value="CLASSE">Classé</option>
            </select>
          </div>
        </div>

        <!-- Tableau des Leads -->
        <div class="bg-navy-900 rounded-2xl border border-white/10 overflow-hidden shadow-xl">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs text-slate-300">
              <thead class="bg-navy-950/80 text-slate-400 uppercase font-heading font-bold text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th class="py-3.5 px-4">Date</th>
                  <th class="py-3.5 px-4">Client / Contact</th>
                  <th class="py-3.5 px-4">Pôle Concerné</th>
                  <th class="py-3.5 px-4">Message / Projet</th>
                  <th class="py-3.5 px-4">Statut</th>
                  <th class="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/5">
                <tr v-for="lead in filteredQuotes" :key="lead.id" class="hover:bg-white/[0.02] transition-colors">
                  <td class="py-3.5 px-4 whitespace-nowrap text-slate-400">
                    {{ new Date(lead.createdAt).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) }}
                  </td>
                  <td class="py-3.5 px-4">
                    <p class="font-bold text-white text-sm">{{ lead.name }}</p>
                    <p class="text-slate-400">{{ lead.phone }}</p>
                    <p v-if="lead.email" class="text-slate-400">{{ lead.email }}</p>
                  </td>
                  <td class="py-3.5 px-4 font-semibold text-gold-400">
                    {{ lead.sector }}
                  </td>
                  <td class="py-3.5 px-4 max-w-xs">
                    <p class="text-slate-200 line-clamp-2">{{ lead.message }}</p>
                  </td>
                  <td class="py-3.5 px-4">
                    <select 
                      :value="lead.status"
                      @change="updateQuoteStatus(lead, ($event.target as HTMLSelectElement).value)"
                      class="px-2.5 py-1 rounded-lg text-xs font-bold border focus:outline-none"
                      :class="{
                        'bg-brandOrange-500/20 text-brandOrange-400 border-brandOrange-500/40': lead.status === 'NOUVEAU',
                        'bg-sky-500/20 text-sky-400 border-sky-500/40': lead.status === 'EN_COURS',
                        'bg-purple-500/20 text-purple-400 border-purple-500/40': lead.status === 'DEVIS_ENVOYE',
                        'bg-emerald-500/20 text-emerald-400 border-emerald-500/40': lead.status === 'GAGNE',
                        'bg-slate-700 text-slate-400 border-slate-600': lead.status === 'CLASSE',
                      }"
                    >
                      <option value="NOUVEAU">Nouveau</option>
                      <option value="EN_COURS">En cours</option>
                      <option value="DEVIS_ENVOYE">Devis envoyé</option>
                      <option value="GAGNE">Gagné</option>
                      <option value="CLASSE">Classé</option>
                    </select>
                  </td>
                  <td class="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                    <a 
                      :href="getWhatsAppUrl(lead)" 
                      target="_blank"
                      class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
                      title="Contacter sur WhatsApp"
                    >
                      <i class="fab fa-whatsapp"></i>
                      <span>WhatsApp</span>
                    </a>
                    <button 
                      type="button"
                      @click="deleteQuote(lead.id)"
                      class="p-1.5 rounded-lg text-red-400 hover:bg-red-500/20 transition-colors"
                      title="Supprimer"
                    >
                      <i class="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
                <tr v-if="filteredQuotes.length === 0">
                  <td colspan="6" class="py-8 text-center text-slate-500">
                    Aucune demande trouvée avec ces filtres.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ============================================================ -->
      <!-- ONGLET 3 : CATALOGUE VÉHICULES                              -->
      <!-- ============================================================ -->
      <section v-if="currentTab === 'vehicles'" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="font-heading font-black text-2xl text-white">Catalogue Automobile &amp; Parc</h2>
            <p class="text-xs text-slate-400">Gérez les véhicules neufs 0 km et occasions certifiées affichés sur le site.</p>
          </div>
          <button 
            type="button"
            @click="openCreateVehicleModal"
            class="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2"
          >
            <i class="fas fa-plus"></i>
            <span>Ajouter un Véhicule</span>
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="v in vehicles" 
            :key="v.id"
            class="bg-navy-900 rounded-2xl border border-white/10 overflow-hidden shadow-lg flex flex-col justify-between"
          >
            <div>
              <div class="relative h-44 overflow-hidden bg-slate-950">
                <img :src="assetUrl(v.img || '')" :alt="v.name" class="w-full h-full object-cover" />
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-navy-950/90 text-gold-400 text-xs font-bold">
                  {{ v.badge }}
                </span>
                <span 
                  class="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase"
                  :class="v.type === 'neufs' ? 'bg-gold-500 text-navy-950' : 'bg-brandOrange-500 text-white'"
                >
                  {{ v.type }}
                </span>
              </div>
              <div class="p-5">
                <p class="text-[10px] font-bold uppercase text-brandOrange-400">{{ v.category }}</p>
                <h4 class="font-heading font-bold text-lg text-white mt-0.5">{{ v.name }}</h4>
                <p class="font-heading font-black text-base text-gold-400 mt-2">{{ v.price }}</p>

                <div class="flex flex-wrap gap-1.5 mt-3">
                  <span v-for="s in v.specs" :key="s" class="px-2 py-0.5 rounded bg-white/5 text-slate-300 text-[10px]">
                    {{ s }}
                  </span>
                </div>
              </div>
            </div>

            <div class="p-5 pt-0 border-t border-white/5 flex items-center justify-between gap-2 mt-4">
              <button 
                type="button"
                @click="openEditVehicleModal(v)" 
                class="px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-200 text-xs font-semibold transition-colors"
              >
                Modifier
              </button>
              <button 
                type="button"
                @click="deleteVehicle(v.id)" 
                class="px-3 py-1.5 rounded-lg text-red-400 hover:bg-red-500/20 text-xs font-semibold transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- ============================================================ -->
      <!-- ONGLET 4 : CHIFFRES CLÉS & PARAMÈTRES DU SITE               -->
      <!-- ============================================================ -->
      <section v-if="currentTab === 'stats'" class="space-y-6 max-w-2xl">
        <div>
          <h2 class="font-heading font-black text-2xl text-white">Chiffres Clés du Site Public</h2>
          <p class="text-xs text-slate-400">Modifiez en direct les compteurs affichés dans la section BTP et en haut de page.</p>
        </div>

        <div class="bg-navy-900 rounded-2xl border border-white/10 p-6 sm:p-8 space-y-5 shadow-xl">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1.5">
                Chantiers BTP Livrés (+)
              </label>
              <input 
                v-model.number="stats.chantiersLivres" 
                type="number" 
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/15 text-white font-bold text-sm focus:outline-none focus:border-gold-500" 
              />
            </div>
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1.5">
                Camions &amp; Engins TP
              </label>
              <input 
                v-model.number="stats.enginsTP" 
                type="number" 
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/15 text-white font-bold text-sm focus:outline-none focus:border-gold-500" 
              />
            </div>
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1.5">
                Véhicules Immatriculés (+)
              </label>
              <input 
                v-model.number="stats.vehiculesImmatricules" 
                type="number" 
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/15 text-white font-bold text-sm focus:outline-none focus:border-gold-500" 
              />
            </div>
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1.5">
                Satisfaction Clients (%)
              </label>
              <input 
                v-model.number="stats.satisfactionClients" 
                type="number" 
                class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/15 text-white font-bold text-sm focus:outline-none focus:border-gold-500" 
              />
            </div>
          </div>

          <button 
            type="button"
            @click="saveStats"
            class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-black text-sm tracking-wide shadow-lg hover:brightness-110 transition-all"
          >
            Enregistrer les modifications
          </button>
        </div>
      </section>

    </main>

    <!-- Modale Ajout / Édition Véhicule -->
    <div v-if="isVehicleModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md">
      <div class="bg-navy-900 border border-white/15 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
        <h3 class="font-heading font-black text-xl text-white mb-4">
          {{ vehicleForm.id ? 'Éditer le Véhicule' : 'Nouveau Véhicule' }}
        </h3>

        <form @submit.prevent="saveVehicle" class="space-y-4">
          <div>
            <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1">Nom / Modèle *</label>
            <input v-model="vehicleForm.name" required type="text" placeholder="Ex: Toyota Land Cruiser Prado TXL" class="w-full px-4 py-2.5 rounded-xl bg-navy-950 border border-white/15 text-white text-sm" />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1">Catégorie</label>
              <input v-model="vehicleForm.category" type="text" placeholder="SUV 4x4 Prestige" class="w-full px-4 py-2.5 rounded-xl bg-navy-950 border border-white/15 text-white text-sm" />
            </div>
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1">Prix en FCFA *</label>
              <input v-model="vehicleForm.price" required type="text" placeholder="Ex: 48 500 000 FCFA" class="w-full px-4 py-2.5 rounded-xl bg-navy-950 border border-white/15 text-white text-sm" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1">Type</label>
              <select v-model="vehicleForm.type" class="w-full px-4 py-2.5 rounded-xl bg-navy-950 border border-white/15 text-white text-sm">
                <option value="neufs">Neuf (0 km)</option>
                <option value="occasion">Occasion Certifiée</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1">Badge</label>
              <input v-model="vehicleForm.badge" type="text" placeholder="Neuf 0 km • En Stock" class="w-full px-4 py-2.5 rounded-xl bg-navy-950 border border-white/15 text-white text-sm" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1">Caractéristiques (séparées par des virgules)</label>
            <input v-model="vehicleSpecsInput" type="text" placeholder="Boîte Auto, Diesel, 7 Places Cuir" class="w-full px-4 py-2.5 rounded-xl bg-navy-950 border border-white/15 text-white text-sm" />
          </div>

          <div>
            <label class="block text-xs font-heading font-bold uppercase text-slate-300 mb-1">URL de l'image</label>
            <input v-model="vehicleForm.img" type="url" placeholder="https://..." class="w-full px-4 py-2.5 rounded-xl bg-navy-950 border border-white/15 text-white text-sm" />
          </div>

          <div class="flex items-center justify-end gap-3 pt-3">
            <button 
              type="button" 
              @click="isVehicleModalOpen = false" 
              class="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white text-xs font-bold"
            >
              Annuler
            </button>
            <button 
              type="submit" 
              class="px-5 py-2.5 rounded-xl bg-gold-500 text-navy-950 font-heading font-bold text-xs uppercase tracking-wider"
            >
              Sauvegarder
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
