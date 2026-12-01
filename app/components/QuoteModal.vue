<script setup lang="ts">
import { ref, watch } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { isQuoteModalOpen, selectedSector, initialDetails, isModalSuccess, closeQuoteModal, submitModalQuote } = useSiteModal()
const assetUrl = useAssetUrl()

const modalName = ref('')
const modalPhone = ref('')
const modalDetails = ref('')
const isSubmitting = ref(false)

watch(isQuoteModalOpen, (open) => {
  if (open) {
    modalName.value = ''
    modalPhone.value = ''
    modalDetails.value = initialDetails.value || ''
  }
})

async function onSubmit() {
  isSubmitting.value = true
  try {
    await submitModalQuote({
      name: modalName.value,
      phone: modalPhone.value,
      sector: selectedSector.value,
      details: modalDetails.value
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div 
    v-show="isQuoteModalOpen" 
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md"
    @click.self="closeQuoteModal"
  >
    <div class="bg-white text-navy-950 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
      
      <!-- Bouton fermer -->
      <button 
        type="button"
        @click="closeQuoteModal" 
        aria-label="Fermer la fenêtre" 
        class="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-navy-900 hover:bg-slate-100 transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>

      <div class="flex items-center gap-3.5 mb-6">
        <div class="w-14 h-14 rounded-full p-0.5 bg-gradient-to-br from-gold-400 to-brandOrange-500 shrink-0 shadow-md">
          <img 
            :src="assetUrl('/logo_les_liens_soude_logistique (2).jpg')" 
            alt="Logo officiel" 
            class="w-full h-full rounded-full object-cover"
          />
        </div>
        <div>
          <span class="text-xs font-heading font-bold uppercase tracking-wider text-brandOrange-600">Réponse sous 24h ouvrées</span>
          <h3 class="font-heading font-black text-xl text-navy-950 leading-tight">Demande de Devis ou Réservation</h3>
          <p class="text-xs text-slate-600 mt-0.5">Équipe commerciale LES LIENS SOUDÉS Abidjan.</p>
        </div>
      </div>

      <form v-if="!isModalSuccess" @submit.prevent="onSubmit" class="space-y-4">
        <div>
          <label for="modal-sector" class="block text-xs font-heading font-bold uppercase text-navy-950 mb-1.5">Pôle concerné</label>
          <select 
            v-model="selectedSector"
            id="modal-sector" 
            required 
            class="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-navy-900 font-semibold text-sm focus:outline-none focus:border-brandOrange-500"
          >
            <option value="Achat Véhicule Neuf ou Occasion">Achat Véhicule Neuf ou Occasion</option>
            <option value="Location de Véhicule">Location de Véhicule (Courte / Longue durée)</option>
            <option value="Transport Urbain VTC / Autocars Interurbains">Transport Urbain (VTC) &amp; Autocars Interurbains</option>
            <option value="Projet Construction / Rénovation BTP">Construction, Rénovation &amp; Génie Civil</option>
            <option value="Matériaux de Construction, Carreaux & Sanitaires">Matériaux BTP, Carreaux &amp; Sanitaires</option>
            <option value="Import-Export & Transport Logistique">Import-Export, Fret &amp; Transit Douanier</option>
            <option value="Partenariat ou Devis Projet">Autre Demande / Synergie Multi-secteurs</option>
          </select>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="modal-name" class="block text-xs font-heading font-bold uppercase text-navy-950 mb-1.5">Nom / Société *</label>
            <input 
              v-model="modalName"
              type="text" 
              id="modal-name" 
              required 
              placeholder="Ex: Jean Kouassi" 
              class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brandOrange-500" 
            />
          </div>
          <div>
            <label for="modal-phone" class="block text-xs font-heading font-bold uppercase text-navy-950 mb-1.5">Téléphone / WhatsApp *</label>
            <input 
              v-model="modalPhone"
              type="tel" 
              id="modal-phone" 
              required 
              placeholder="Ex: +225 07 00 00 00 00" 
              class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brandOrange-500" 
            />
          </div>
        </div>

        <div>
          <label for="modal-details" class="block text-xs font-heading font-bold uppercase text-navy-950 mb-1.5">Détails de votre besoin</label>
          <textarea 
            v-model="modalDetails"
            id="modal-details" 
            rows="3" 
            required 
            placeholder="Modèle de véhicule, quantité de matériaux, trajet transport, surface de chantier..." 
            class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brandOrange-500"
          ></textarea>
        </div>

        <button 
          type="submit" 
          :disabled="isSubmitting"
          class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-black text-sm shadow-lg shadow-brandOrange-500/25 transition-all flex items-center justify-center gap-2"
        >
          <span v-if="!isSubmitting">Transmettre ma demande</span>
          <span v-else>Envoi en cours...</span>
        </button>
      </form>

      <!-- Message de confirmation -->
      <div v-else class="text-center py-6">
        <div class="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
        </div>
        <h4 class="font-heading font-black text-xl text-navy-950 mb-2">Demande transmise avec succès !</h4>
        <p class="text-sm text-slate-600 mb-6">
          Merci. Notre équipe commerciale de <strong>LES LIENS SOUDÉS</strong> vous contactera très rapidement par WhatsApp ou par téléphone.
        </p>
        <button 
          type="button"
          @click="closeQuoteModal" 
          class="px-6 py-2.5 rounded-xl bg-navy-900 text-white font-heading font-bold text-sm"
        >
          Fermer
        </button>
      </div>
    </div>
  </div>
</template>
