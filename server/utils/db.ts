import fs from 'node:fs'
import path from 'node:path'

export interface QuoteLead {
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

export interface Vehicle {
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

export interface Chantier {
  id: string
  title: string
  type: string
  location: string
  status: 'EN_COURS' | 'LIVRE'
  year: string
  img: string
  desc: string
}

export interface SiteStats {
  chantiersLivres: number
  enginsTP: number
  vehiculesImmatricules: number
  satisfactionClients: number
}

export interface AdminUser {
  id: string
  email: string
  name: string
  role: 'SUPER_ADMIN' | 'COMMERCIAL_AUTO' | 'BTP_PROJET'
  passwordHash: string
}

export interface DatabaseSchema {
  quotes: QuoteLead[]
  vehicles: Vehicle[]
  chantiers: Chantier[]
  stats: SiteStats
  users: AdminUser[]
}

const DB_DIR = path.resolve(process.cwd(), '.data')
const DB_FILE = path.join(DB_DIR, 'database.json')

function getInitialData(): DatabaseSchema {
  return {
    quotes: [
      {
        id: 'quote-1',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        name: 'Koffi Kouamé Emmanuel',
        phone: '+2250708091011',
        email: 'koffi.e@groupecotedivoire.ci',
        sector: 'Achat Véhicule Neuf ou Occasion',
        message: 'Demande de cotation pour Toyota Land Cruiser Prado TXL neuf 0 km. Délai de livraison et options de reprise.',
        status: 'NOUVEAU',
        notes: 'Prospect sérieux, société d\'ingénierie à Cocody.'
      },
      {
        id: 'quote-2',
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        name: 'Société Générale de BTP Abidjan',
        phone: '+2252722405060',
        email: 'achats@sgbtp-ci.com',
        sector: 'Matériaux de Construction, Carreaux & Sanitaires',
        message: 'Besoin urgent de 1200 m² de carreaux 60x120 grès cérame poli et 45 tonnes de fer à béton FeE500 pour chantier Marcory.',
        status: 'EN_COURS',
        notes: 'Devis matériaux chiffré par le responsable comptoir.'
      },
      {
        id: 'quote-3',
        createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
        name: 'Dr. Jennifer SAHI',
        phone: '+2250555667788',
        email: 'jennifer.sahi@clinique-abidjan.ci',
        sector: 'Location de Véhicules',
        message: 'Location mensuelle longue durée avec chauffeur pour délégation médicale (Berline SUV prestige).',
        status: 'DEVIS_ENVOYE',
        notes: 'Offre envoyée par WhatsApp et courriel.'
      }
    ],
    vehicles: [
      {
        id: 'veh-1',
        name: 'Toyota Land Cruiser Prado TXL',
        category: 'SUV 4x4 Prestige • Neuf 0 km',
        price: '48 500 000 FCFA',
        type: 'neufs',
        specs: ['Boîte Automatique', 'Diesel 2.8L Turbo', '7 Places Cuir', 'Garantie 3 ans'],
        badge: 'Neuf 0 km • En Stock',
        img: '/images/toyota-prado.jpg',
        inStock: true
      },
      {
        id: 'veh-2',
        name: 'Mitsubishi L200 Double Cabine',
        category: 'Pick-Up Tout-Terrain & Chantier',
        price: '24 900 000 FCFA',
        type: 'neufs',
        specs: ['4x4 Enclenchable', 'Turbo Diesel 2.4L', 'Benne Renforcée', 'Climatisation'],
        badge: 'Neuf 0 km • Robuste',
        img: '/images/mitsubishi-l200.jpg',
        inStock: true
      },
      {
        id: 'veh-3',
        name: 'Hyundai Tucson Executive 2024',
        category: 'SUV Urbain & Direction',
        price: '22 500 000 FCFA',
        type: 'neufs',
        specs: ['Boîte Auto 8 rapports', 'Essence 2.0L', 'Caméra 360°', 'Toit Panoramique'],
        badge: 'Neuf 0 km • Prestige',
        img: '/images/hyundai-tucson.jpg',
        inStock: true
      },
      {
        id: 'veh-4',
        name: 'Toyota Hilux Revo 2022',
        category: 'Pick-Up 4x4 • Occasion Certifiée',
        price: '16 800 000 FCFA',
        type: 'occasion',
        specs: ['42 000 km réels', 'Diesel D-4D', 'Contrôle 120 points', 'Entretien Concession'],
        badge: 'Certifié 120 Pts • Garanti',
        img: '/images/toyota-hilux.jpg',
        inStock: true
      },
      {
        id: 'veh-5',
        name: 'Mercedes-Benz GLC 300 4MATIC',
        category: 'SUV Premium de Direction',
        price: '23 500 000 FCFA',
        type: 'occasion',
        specs: ['54 000 km', 'Automatique 9G-Tronic', 'Intérieur Cuir Brun', 'Toit Ouvrant'],
        badge: 'Occasion Premium • 12 mois',
        img: '/images/mercedes-glc.jpg',
        inStock: true
      },
      {
        id: 'veh-6',
        name: 'Kia Sportage GT-Line 2021',
        category: 'SUV Familial & Urbain',
        price: '13 900 000 FCFA',
        type: 'occasion',
        specs: ['61 500 km', 'Automatique', 'Climatisation Bi-zone', 'Prêt à immatriculer'],
        badge: 'Certifié • Très Bon État',
        img: '/images/kia-sportage.jpg',
        inStock: true
      }
    ],
    chantiers: [
      {
        id: 'ch-1',
        title: 'Résidence Duplex Haut Standing',
        type: 'Villas & Gros Œuvre Béton Armé',
        location: 'Abidjan, Cocody Riviera Golf',
        status: 'LIVRE',
        year: '2026',
        img: '/images/chantier-btp.jpg',
        desc: 'Fondations spéciales, structure métallique et carrelage grand format.'
      },
      {
        id: 'ch-2',
        title: 'Plateforme Logistique & Entrepôt Sécurisé',
        type: 'Charpente Métallique & Dallage Lourd',
        location: 'Yopougon Zone Industrielle',
        status: 'LIVRE',
        year: '2025',
        img: '/images/entrepot.jpg',
        desc: 'Bâtiment industriel de 3500 m² avec bureaux de transit et quais de déchargement.'
      },
      {
        id: 'ch-3',
        title: 'Immeuble Commercial R+5',
        type: 'Génie Civil & VRD',
        location: 'San-Pédro, Zone Portuaire',
        status: 'EN_COURS',
        year: '2026',
        img: '/images/immeuble-btp.jpg',
        desc: 'Réalisation des fondations profondes et coulage des dalles en béton armé.'
      }
    ],
    stats: {
      chantiersLivres: 145,
      enginsTP: 68,
      vehiculesImmatricules: 320,
      satisfactionClients: 98
    },
    users: [
      {
        id: 'user-admin',
        email: 'direction@lesliensoudes.ci',
        name: 'Direction Générale LLS',
        role: 'SUPER_ADMIN',
        // Mot de passe par défaut : admin123
        passwordHash: 'admin123'
      }
    ]
  }
}

export function readDatabase(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true })
    }
    if (!fs.existsSync(DB_FILE)) {
      const initial = getInitialData()
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8')
      return initial
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch (error) {
    console.error('Error reading database file:', error)
    return getInitialData()
  }
}

export function writeDatabase(data: DatabaseSchema): void {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true })
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    console.error('Error writing database file:', error)
  }
}
