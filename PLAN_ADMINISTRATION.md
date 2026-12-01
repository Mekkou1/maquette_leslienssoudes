# Plan Stratégique & Technique — Espace Administration (Back-Office)
## LES LIENS SOUDÉS — Abidjan, Côte d'Ivoire

---

## 1. Vision Globale & Objectifs Métiers

Pour un groupe multisectoriel d'envergure tel que **LES LIENS SOUDÉS**, le back-office ne doit pas être un simple éditeur de contenu, mais un véritable **cockpit de pilotage opérationnel et commercial** connecté aux réalités du marché ivoirien et sous-régional (CEDEAO).

### Objectifs Clés
- **Centraliser & Traiter les Leads** : Réception en temps réel des demandes de cotation (fret, BTP, transport) et des réservations de véhicules.
- **Réactivité Commerciale WhatsApp & Téléphone** : Permettre aux commerciaux de contacter immédiatement les prospects via WhatsApp ou appel direct.
- **Autonomie Opérationnelle** : Permettre à l'équipe de mettre à jour le catalogue de véhicules (neufs/occasions, prix FCFA, stocks) et les matériaux sans intervention d'un développeur.
- **Valorisation des Réalisations** : Publier régulièrement l'état d'avancement des chantiers BTP et ouvrages d'art.

---

## 2. Architecture Technique (Écosystème Nuxt 4)

```mermaid
flowchart TD
    Site["Front-Office Public Nuxt 4"] -->|Formulaires & Réservations| API["Routes Serveur Nitro (/api/admin/...)"]
    Admin["Back-Office /admin (Équipe LLS)"] -->|Auth JWT & CRUD| API
    API --> DB[("Base de Données (PostgreSQL / SQLite / Supabase)")]
    API --> Storage["Stockage Médias (Photos Véhicules & Chantiers)"]
    API --> Notif["Alertes Directes (WhatsApp / E-mail Commercial)"]
```

### Caractéristiques Techniques
- **Routage dédié** : Espace isolé sous `/admin` avec son propre layout ergonomique (`app/layouts/admin.vue`).
- **Backend API Nitro natif** : Gestion des endpoints sécurisés dans `server/api/admin/`.
- **Authentification & Sécurité** : Sessions chiffrées / JWT, protection CSRF, hachage des mots de passe (Argon2 / Bcrypt).
- **Base de Données recommandée** :
  - *Option Rapide (Phase 1)* : **SQLite / Drizzle ORM** (zéro configuration de serveur, idéal pour démarrer).
  - *Option Production Scalable* : **PostgreSQL / Supabase** (parfait pour la gestion multi-utilisateurs et le stockage cloud d'images).

---

## 3. Les 7 Modules Fonctionnels Détaillés

### Module 1 : Tableau de Bord & Indicateurs Clés (Dashboard)
- **Compteurs en temps réel** :
  - Nouvelles demandes de devis non traitées.
  - Réservations de véhicules en attente.
  - Répartition des demandes par pôle (Auto, BTP, Transport, Transit/Fret).
- **Graphiques d'activité** : Évolution mensuelle des demandes et taux de conversion.
- **Flux d'activité récent** : Liste chronologique des 10 dernières actions clients.

---

### Module 2 : CRM & Suivi des Demandes de Devis (Module Prioritaire)
- **Tableau de gestion des leads** :
  - Informations : Date, Nom / Entreprise, Téléphone, E-mail, Pôle ciblé, Description du besoin.
  - Statuts du pipeline commercial :
    - `Nouveau` (Alerte visuelle)
    - `En cours de traitement`
    - `Devis transmis`
    - `Gagné / Converti`
    - `Classé sans suite`
- **Actions rapides à un clic** :
  - **Lien WhatsApp direct** : Ouvre WhatsApp Web ou l'application avec un message pré-rempli personnalisé :  
    *« Bonjour [Nom], suite à votre demande sur le site LES LIENS SOUDÉS concernant [Pôle/Véhicule], voici notre proposition... »*
  - **Appel téléphonique** en un clic sur mobile / tablette.
  - **Export des données** : Export CSV / Excel pour les relances commerciales et l'archivage.

---

### Module 3 : Gestion du Catalogue Automobile (Véhicules)
- **Interface CRUD (Création, Lecture, Mise à jour, Suppression)** :
  - Catégorie : *Neuf 0 km* ou *Occasion certifiée 120 points*.
  - Marque & Modèle (ex: Toyota Land Cruiser Prado TXL, Mitsubishi L200, Mercedes GLC...).
  - Carrosserie (SUV 4x4, Pick-Up, Berline, Utilitaire).
  - Prix indicatif en FCFA.
  - Caractéristiques techniques clés (Boîte de vitesse, motorisation, kilométrage réel, garantie constructeur).
  - Badge de disponibilité : `En Stock`, `Arrivage imminent`, `Réservé`, `Vendu`.
- **Galerie Médias** : Upload de plusieurs photos par véhicule avec compression et optimisation automatique.

---

### Module 4 : Chantiers & Portfolio BTP
- **Fiches Réalisations** :
  - Nom du chantier / ouvrage d'art (ex: Villas de standing, Immeubles, Hangars logistiques, VRD).
  - Localisation (Abidjan, San-Pédro, Yamoussoukro, Bouaké...).
  - Date de début et date de livraison estimée / effective.
  - Galerie photos d'avancement de chantier (Gros œuvre, soudure, finitions).
  - Statut : `En cours d'exécution` ou `Chantier livré avec succès`.
- **Gestion des Compteurs Statistiques du Site Public** :
  - Possibilité de mettre à jour directement les 4 chiffres clés affichés en page d'accueil (ex: *145+ Chantiers BTP livrés*, *68 Camions & Engins*, *320+ Véhicules*, *98% Satisfaction*).

---

### Module 5 : Comptoir Matériaux, Carreaux & Sanitaires
- **Catalogue des Matériaux** :
  - Carreaux & Faïence (formats 60x60, 60x120, grès cérame, marbre, finitions).
  - Sanitaires & Robinetterie (vasques suspendues, douches italiennes, packs WC).
  - Matériaux de gros œuvre (Fer à béton certifié FeE500, Ciment CPJ 42.5).
- **Gestion des Stocks & Disponibilités** :
  - `Disponible immédiatement en showroom Zone 4 / Yopougon`.
  - `Approvisionnement direct par camion-benne sur chantier`.
  - `Sur commande usine`.

---

### Module 6 : Flotte de Transport & Réservations Mobilité
- **Gestion des demandes spécifiques de mobilité** :
  - Navettes aéroport FHB (date de vol, compagnie, nombre de passagers, berline/van).
  - Location de flottes corporatives (entreprises, délégations VIP).
  - Demandes de transport interurbain et fret lourd (porte-conteneurs 20'/40').

---

### Module 7 : Gestion des Utilisateurs & Rôles (RBAC)

| Rôle | Périmètre d'accès |
| :--- | :--- |
| **Super Administrateur (Direction Générale)** | Accès complet : tableau de bord financier/KPIs, gestion des utilisateurs, validation des devis majeurs, configuration globale. |
| **Commercial Pôle Véhicules** | Traitement des devis auto, ajout et mise à jour des véhicules neufs/occasions, suivi des réservations. |
| **Chef de Projet / Conducteur BTP** | Gestion du portfolio chantiers, mise à jour des matériaux en stock et consultation des demandes BTP. |
| **Responsable Fret & Mobilité** | Traitement des demandes d'import-export, conteneurs, navettes aéroport et flottes de transport. |

---

## 4. Feuille de Route & Phases de Déploiement

```mermaid
gantt
    title Feuille de Route de Déploiement du Back-Office
    dateFormat  YYYY-MM-DD
    section Phase 1 : CRM & Devis
    Auth & Layout Admin           :p1_1, 2026-12-01, 3d
    Base de Données & Formulaires :p1_2, after p1_1, 4d
    Traitement Leads & WhatsApp   :p1_3, after p1_2, 3d
    section Phase 2 : Véhicules
    CRUD Catalogue Automobile     :p2_1, after p1_3, 4d
    Upload Médias & Badges Stock  :p2_2, after p2_1, 3d
    section Phase 3 : BTP & Matériaux
    Portfolio Chantiers & Photos  :p3_1, after p2_2, 4d
    Vitrine Carreaux & Sanitaires :p3_2, after p3_1, 3d
    section Phase 4 : Rôles & Export
    Gestion Utilisateurs (RBAC)   :p4_1, after p3_2, 3d
    Export Excel & Notifications  :p4_2, after p4_1, 3d
```

### Synthèse des Étapes
1. **Phase 1 (Prioritaire - 10 jours)** : Mise en place de l'authentification (`/admin/login`), connexion de la base de données, et interface de traitement des demandes de devis avec relance WhatsApp directe.
2. **Phase 2 (1 semaine)** : Interface d'administration du catalogue de véhicules neufs et d'occasion.
3. **Phase 3 (1 semaine)** : Gestionnaire des chantiers BTP et vitrine des carreaux / sanitaires.
4. **Phase 4 (1 semaine)** : Rôles multi-utilisateurs, alertes automatiques et export de rapports de gestion.

---

*Document préparé pour le projet **LES LIENS SOUDÉS** — Société multisectorielle d'excellence à Abidjan.*
