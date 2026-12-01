<script setup lang="ts">
const currentYear = new Date().getFullYear()
const assetUrl = useAssetUrl()
</script>

<template>
  <footer class="bg-navy-950 text-slate-400 border-t border-white/10 pt-16 pb-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        
        <!-- Col 1 : Présentation -->
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="w-12 h-12 rounded-full p-0.5 bg-gradient-to-br from-gold-400 to-brandOrange-500 shrink-0 shadow-md">
              <img 
                :src="assetUrl('/logo_les_liens_soude_logistique (2).jpg')" 
                alt="Logo officiel" 
                class="w-full h-full rounded-full object-cover"
              />
            </div>
            <span class="font-heading font-black text-lg text-white">LES LIENS SOUDÉS</span>
          </div>
          <p class="text-sm leading-relaxed mb-4">
            Leader multisectoriel en Côte d'Ivoire. Nous unissons solidité, réactivité et excellence opérationnelle pour accompagner vos projets d'importation, de mobilité et de construction.
          </p>
        </div>

        <!-- Col 2 : Auto & Transport -->
        <div>
          <h4 class="font-heading font-bold text-white text-xs uppercase tracking-wider mb-4">Véhicules &amp; Mobilité</h4>
          <ul class="space-y-2.5 text-sm">
            <li><a href="#catalogue" class="hover:text-gold-400 transition-colors">Véhicules neufs zéro kilomètre</a></li>
            <li><a href="#catalogue" class="hover:text-gold-400 transition-colors">Occasions certifiées 120 points</a></li>
            <li><a href="#poles" class="hover:text-gold-400 transition-colors">Location courte &amp; longue durée</a></li>
            <li><a href="#transport" class="hover:text-gold-400 transition-colors">Flotte VTC urbaine</a></li>
            <li><a href="#transport" class="hover:text-gold-400 transition-colors">Autocars interurbains</a></li>
          </ul>
        </div>

        <!-- Col 3 : BTP & Fret -->
        <div>
          <h4 class="font-heading font-bold text-white text-xs uppercase tracking-wider mb-4">BTP, Matériaux &amp; Fret</h4>
          <ul class="space-y-2.5 text-sm">
            <li><a href="#construction" class="hover:text-gold-400 transition-colors">Construction &amp; Génie civil</a></li>
            <li><a href="#construction" class="hover:text-gold-400 transition-colors">Carreaux 60x60, 60x120 &amp; Faïence</a></li>
            <li><a href="#construction" class="hover:text-gold-400 transition-colors">Sanitaires design &amp; Robinetterie</a></li>
            <li><a href="#poles" class="hover:text-gold-400 transition-colors">Import-Export &amp; Fret portuaire</a></li>
            <li><a href="#synergie" class="hover:text-gold-400 transition-colors">Entrepôt &amp; Stockage sécurisé</a></li>
          </ul>
        </div>

        <!-- Col 4 : Coordonnées Officielles LES LIENS SOUDÉS -->
        <div>
          <h4 class="font-heading font-bold text-white text-xs uppercase tracking-wider mb-4">Direction Abidjan</h4>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-2.5">
              <span class="text-brandOrange-500 font-bold">📍</span>
              <span>Abidjan, Yopougon Cité Verte, Carrefour Sebaco, Côte d'Ivoire</span>
            </li>
            <li class="flex items-center gap-2.5">
              <span class="text-gold-500 font-bold">📞</span>
              <a href="tel:+2252724266438" class="text-slate-200 hover:text-gold-400 transition-colors font-medium">Fixe : +225 27 24 26 64 38</a>
            </li>
            <li class="flex items-center gap-2.5">
              <span class="text-emerald-400 font-bold"><i class="fab fa-whatsapp"></i></span>
              <a href="https://wa.me/2250700943359" target="_blank" rel="noopener noreferrer" class="text-emerald-400 hover:text-emerald-300 transition-colors font-semibold">Tél / WhatsApp : +225 07 00 94 33 59</a>
            </li>
            <li class="flex items-center gap-2.5">
              <span class="text-brandOrange-500 font-bold">✉️</span>
              <a href="mailto:contact@lesliensoudes.ci" class="text-slate-300 hover:text-white transition-colors">contact@lesliensoudes.ci</a>
            </li>
          </ul>
        </div>

      </div>

      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
        <p>
          &copy; <span>{{ currentYear }}</span> LES LIENS SOUDÉS (Yopougon Cité Verte Carrefour Sebaco • Fixe : 27 24 26 64 38 • Tél : 07 00 94 33 59). Tous droits réservés.
          <NuxtLink to="/admin/login" class="text-slate-600 hover:text-gold-400 transition-colors ml-3 font-semibold">
            [Espace Admin]
          </NuxtLink>
        </p>
        <p class="text-slate-500">Import-Export • Véhicules • Transport Urbain &amp; Interurbain • Construction BTP • Logistique</p>
      </div>
    </div>
  </footer>
</template>
