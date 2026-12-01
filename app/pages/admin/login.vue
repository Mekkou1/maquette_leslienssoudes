<script setup lang="ts">
import { ref } from 'vue'

const email = ref('direction@lesliensoudes.ci')
const assetUrl = useAssetUrl()
const password = ref('admin123')
const errorMessage = ref('')
const isLoading = ref(false)

async function handleLogin() {
  errorMessage.value = ''
  isLoading.value = true

  try {
    const res = await $fetch<{ success: boolean; user: any }>('/api/admin/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value
      }
    })

    if (res.success) {
      navigateTo('/admin')
    }
  } catch (err: any) {
    errorMessage.value = err.data?.statusMessage || 'Identifiants incorrects. Veuillez réessayer.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-navy-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden hero-radial-bg">
    <div class="absolute inset-0 tech-grid-overlay pointer-events-none"></div>

    <div class="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
      <NuxtLink to="/" class="inline-flex items-center gap-3 group focus:outline-none mb-6">
        <div class="w-14 h-14 rounded-full p-0.5 bg-gradient-to-br from-gold-400 via-gold-500 to-brandOrange-500 shadow-xl shadow-gold-500/25 group-hover:scale-105 transition-transform">
          <img 
            :src="assetUrl('/logo_les_liens_soude_logistique (2).jpg')" 
            alt="Logo officiel Les Liens Soudé" 
            class="w-full h-full rounded-full object-cover"
          />
        </div>
        <div class="flex flex-col text-left">
          <span class="font-heading font-black text-xl tracking-wider text-white">
            LES LIENS SOUDÉS
          </span>
          <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
            Espace d'Administration
          </span>
        </div>
      </NuxtLink>

      <h2 class="text-2xl font-heading font-black text-white">
        Connexion Direction &amp; Équipe Commerciale
      </h2>
      <p class="mt-2 text-xs text-slate-400">
        Accès réservé au personnel habilité pour la gestion des opérations et devis.
      </p>
    </div>

    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4 sm:px-0">
      <div class="bg-navy-900/90 py-8 px-6 sm:px-10 shadow-2xl rounded-2xl border border-white/10 backdrop-blur-xl">
        <form @submit.prevent="handleLogin" class="space-y-5" novalidate>
          <div v-if="errorMessage" class="p-3.5 rounded-xl bg-red-500/15 border border-red-400/40 text-red-200 text-xs font-medium">
            {{ errorMessage }}
          </div>

          <div>
            <label for="admin-email" class="block text-xs font-heading font-bold uppercase text-slate-200 mb-1.5">
              Adresse Courriel
            </label>
            <input 
              v-model="email"
              id="admin-email" 
              type="email" 
              required 
              placeholder="direction@lesliensoudes.ci" 
              class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors text-sm"
            />
          </div>

          <div>
            <label for="admin-password" class="block text-xs font-heading font-bold uppercase text-slate-200 mb-1.5">
              Mot de passe
            </label>
            <input 
              v-model="password"
              id="admin-password" 
              type="password" 
              required 
              placeholder="••••••••" 
              class="w-full px-4 py-3 rounded-xl bg-navy-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-gold-500 transition-colors text-sm"
            />
          </div>

          <div class="p-3 rounded-xl bg-gold-500/10 border border-gold-500/20 text-[11px] text-slate-300">
            <span class="font-bold text-gold-400">Compte Démo :</span><br />
            Email : <code class="text-white">direction@lesliensoudes.ci</code><br />
            Mot de passe : <code class="text-white">admin123</code>
          </div>

          <button 
            type="submit" 
            :disabled="isLoading"
            class="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-brandOrange-500 text-navy-950 font-heading font-black text-sm tracking-wide shadow-lg shadow-brandOrange-500/25 hover:brightness-110 transition-all flex items-center justify-center gap-2"
          >
            <span v-if="!isLoading">Accéder au Tableau de Bord</span>
            <span v-else>Connexion en cours...</span>
          </button>
        </form>

        <div class="mt-6 pt-6 border-t border-white/10 text-center">
          <NuxtLink to="/" class="text-xs font-semibold text-slate-400 hover:text-gold-400 transition-colors inline-flex items-center gap-1.5">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            <span>Retourner au site public</span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
