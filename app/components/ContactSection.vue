<script setup lang="ts">
import { ref } from 'vue'
import { useSiteModal } from '~/composables/useSiteModal'

const { showToast } = useSiteModal()

const name = ref('')
const phone = ref('')
const email = ref('')
const service = ref('Achat Véhicule Neuf ou Occasion')
const message = ref('')
const isSending = ref(false)

const feedback = ref<{ text: string; isError: boolean } | null>(null)

async function handleSubmit() {
  if (!name.value.trim() || !phone.value.trim()) {
    feedback.value = {
      text: 'Veuillez renseigner votre nom et votre numéro de téléphone.',
      isError: true
    }
    return
  }

  isSending.value = true
  try {
    await $fetch('/api/quote', {
      method: 'POST',
      body: {
        name: name.value,
        phone: phone.value,
        email: email.value,
        sector: service.value,
        message: message.value
      }
    })

    feedback.value = {
      text: `Merci ${name.value} ! Votre demande pour le pôle ${service.value} a été enregistrée. Un conseiller de notre bureau d'Abidjan vous recontactera rapidement au ${phone.value}.`,
      isError: false
    }

    showToast('Demande envoyée avec succès à LES LIENS SOUDÉS.')
    name.value = ''
    phone.value = ''
    email.value = ''
    message.value = ''
  } catch (err: any) {
    feedback.value = {
      text: err.data?.statusMessage || 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou nous contacter par téléphone.',
      isError: true
    }
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <section id="contact" class="py-20 sm:py-28 bg-navy-950 text-white relative border-t border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">

        <!-- Coordonnées Officielles Abidjan -->
        <div class="lg:col-span-5 space-y-8">
          <div>
            <span class="inline-block px-3.5 py-1.5 rounded-lg bg-gold-500/15 border border-gold-500/35 text-gold-400 font-heading font-bold text-xs uppercase tracking-[0.2em] mb-3">
              Étude &amp; Chiffrage Sous 24h
            </span>
            <h2 class="font-heading font-black text-3xl sm:text-4xl text-white">
              Contactez <span class="text-gold-400">LES LIENS SOUDÉS</span>
            </h2>
            <p class="mt-3 text-slate-300 text-base leading-relaxed">
              Nos ingénieurs et chargés d'affaires de notre siège d'Abidjan vous conseillent et établissent un devis détaillé adapté à votre projet.
            </p>
          </div>

          <div class="space-y-4">
            <div class="flex items-start gap-4 p-4 rounded-xl bg-navy-900/80 border border-white/10">
              <div class="w-11 h-11 rounded-xl bg-gold-500/15 text-gold-400 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <h3 class="font-heading font-bold text-white text-base">Siège Social &amp; Direction</h3>
                <p class="text-sm text-slate-300 mt-0.5">Abidjan, Yopougon Cité Verte, Carrefour Sebaco, Côte d'Ivoire</p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-4 rounded-xl bg-navy-900/80 border border-white/10">
              <div class="w-11 h-11 rounded-xl bg-brandOrange-500/15 text-brandOrange-500 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <div>
                <h3 class="font-heading font-bold text-white text-base">Lignes Directes &amp; WhatsApp Commercial</h3>
                <p class="text-sm text-slate-300 mt-0.5">
                  <a href="tel:+2252724266438" class="hover:text-gold-400 font-semibold transition-colors">Fixe : +225 27 24 26 64 38</a> &bull; 
                  <a href="https://wa.me/2250700943359" target="_blank" rel="noopener noreferrer" class="hover:text-emerald-400 font-bold transition-colors">Tél / WhatsApp : +225 07 00 94 33 59</a>
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4 p-4 rounded-xl bg-navy-900/80 border border-white/10">
              <div class="w-11 h-11 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <h3 class="font-heading font-bold text-white text-base">Courriel d'Affaires</h3>
                <p class="text-sm text-slate-300 mt-0.5">contact@lesliensoudes.ci / commercial@lesliensoudes.ci</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Formulaire de Contact avec Toast & Validation -->
        <div class="lg:col-span-7">
          <div class="p-6 sm:p-10 rounded-2xl bg-navy-900 border border-white/10 shadow-2xl">
            <form @submit.prevent="handleSubmit" class="space-y-5" novalidate>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label for="c-name" class="block text-xs font-heading font-bold uppercase text-slate-200 mb-2">Nom &amp; Prénoms / Société *</label>
                  <input 
                    v-model="name"
                    type="text" 
                    id="c-name" 
                    required 
                    placeholder="Ex: Jean-Marc Koffi / Société CI..." 
                    class="w-full px-4 py-3.5 rounded-xl bg-navy-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors text-sm" 
                  />
                </div>
                <div>
                  <label for="c-phone" class="block text-xs font-heading font-bold uppercase text-slate-200 mb-2">Téléphone / WhatsApp *</label>
                  <input 
                    v-model="phone"
                    type="tel" 
                    id="c-phone" 
                    required 
                    placeholder="Ex: +225 07 00 00 00 00" 
                    class="w-full px-4 py-3.5 rounded-xl bg-navy-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors text-sm" 
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label for="c-email" class="block text-xs font-heading font-bold uppercase text-slate-200 mb-2">Email Professionnel</label>
                  <input 
                    v-model="email"
                    type="email" 
                    id="c-email" 
                    placeholder="contact@entreprise.ci" 
                    class="w-full px-4 py-3.5 rounded-xl bg-navy-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors text-sm" 
                  />
                </div>
                <div>
                  <label for="c-service" class="block text-xs font-heading font-bold uppercase text-slate-200 mb-2">Pôle Concerné *</label>
                  <select 
                    v-model="service"
                    id="c-service" 
                    required 
                    class="w-full px-4 py-3.5 rounded-xl bg-navy-950 border border-white/15 text-white focus:outline-none focus:border-gold-500 transition-colors text-sm"
                  >
                    <option value="Achat Véhicule Neuf ou Occasion">Achat Véhicule Neuf ou Occasion</option>
                    <option value="Location de Véhicules Pro / VIP">Location de Véhicules Pro / VIP</option>
                    <option value="Transport Urbain (VTC) & Lignes Autocars">Transport Urbain (VTC) &amp; Lignes Autocars</option>
                    <option value="Construction, Rénovation & Génie Civil">Construction, Rénovation &amp; Génie Civil</option>
                    <option value="Matériaux BTP, Carreaux & Sanitaires">Matériaux BTP, Carreaux &amp; Sanitaires</option>
                    <option value="Import-Export, Fret & Transit Douanier">Import-Export, Fret &amp; Transit Douanier</option>
                    <option value="Partenariat Multisectoriel Global">Partenariat Multisectoriel Global</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="c-message" class="block text-xs font-heading font-bold uppercase text-slate-200 mb-2">Détails de Votre Besoin *</label>
                <textarea 
                  v-model="message"
                  id="c-message" 
                  rows="4" 
                  required 
                  placeholder="Précisez le modèle de véhicule recherché, la quantité de matériaux/carrelage, le trajet ou la nature de votre chantier..." 
                  class="w-full px-4 py-3.5 rounded-xl bg-navy-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors text-sm"
                ></textarea>
              </div>

              <!-- Message de retour -->
              <div 
                v-if="feedback" 
                :class="feedback.isError 
                  ? 'bg-red-500/15 border-red-400/40 text-red-200' 
                  : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'"
                class="p-4 rounded-xl text-sm font-medium border"
              >
                {{ feedback.text }}
              </div>

              <button 
                type="submit" 
                :disabled="isSending"
                class="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-black text-base tracking-wide shadow-lg shadow-brandOrange-500/25 hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <span v-if="!isSending">Envoyer ma Demande à LES LIENS SOUDÉS</span>
                <span v-else>Transmission en cours...</span>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
