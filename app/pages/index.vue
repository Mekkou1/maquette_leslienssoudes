<script setup lang="ts">
// Page d'accueil publique LES LIENS SOUDÉS
</script>

<template>
  <div>
    <!-- Barre de Navigation -->
    <Navbar />

    <!-- Corps Principal de la Page -->
    <main>
      <!-- 1. Hero Futuriste avec Réseau de Particules et Sceau Orbital -->
      <HeroSection />

      <!-- 2. Panneaux Extensibles Interactifs des 5 Métiers -->
      <MetiersPanels />

      <!-- 3. Section Filtrante des 6 Pôles d'Excellence -->
      <PolesSection />

      <!-- 4. Section Transport & Mobilité avec Route Animée -->
      <TransportSection />

      <!-- 5. Catalogue Interactif des Véhicules Neufs & Occasion -->
      <CatalogueSection />

      <!-- 6. Section BTP, Matériaux, Carreaux & Soudure avec Compteurs Animés -->
      <ConstructionSection />

      <!-- 7. Synergie Opérationnelle, Showrooms & Entrepôt -->
      <SynergieSection />

      <!-- 8. Section Contact & Formulaire de Devis -->
      <ContactSection />
    </main>

    <!-- Pied de Page Officiel -->
    <FooterSection />

    <!-- Modale de Devis Interactive Globale -->
    <QuoteModal />

    <!-- Badge Développeur Flottant TechArtisan -->
    <TechArtisanBadge />

    <!-- Notification Toast Flottante -->
    <ToastNotification />
  </div>
</template>
