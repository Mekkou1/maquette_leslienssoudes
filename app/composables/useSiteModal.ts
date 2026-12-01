import { ref } from 'vue'

const isQuoteModalOpen = ref(false)
const selectedSector = ref('Achat Véhicule Neuf ou Occasion')
const initialDetails = ref('')
const isModalSuccess = ref(false)

const toastMessage = ref('')
const isToastVisible = ref(false)
let toastTimeout: any = null

export function useSiteModal() {
  function openQuoteModal(sector?: string, details?: string) {
    if (sector) {
      selectedSector.value = sector
    }
    initialDetails.value = details || ''
    isModalSuccess.value = false
    isQuoteModalOpen.value = true
  }

  function closeQuoteModal() {
    isQuoteModalOpen.value = false
    isModalSuccess.value = false
    initialDetails.value = ''
  }

  async function submitModalQuote(payload?: { name: string; phone: string; sector: string; details: string }) {
    if (payload) {
      try {
        await $fetch('/api/quote', {
          method: 'POST',
          body: {
            name: payload.name,
            phone: payload.phone,
            sector: payload.sector,
            details: payload.details
          }
        })
      } catch (err) {
        console.error('Erreur API quote:', err)
      }
    }
    isModalSuccess.value = true
    showToast('Votre demande a bien été envoyée à LES LIENS SOUDÉS !')
  }

  function showToast(message: string) {
    toastMessage.value = message
    isToastVisible.value = true
    if (toastTimeout) clearTimeout(toastTimeout)
    toastTimeout = setTimeout(() => {
      isToastVisible.value = false
    }, 3800)
  }

  return {
    isQuoteModalOpen,
    selectedSector,
    initialDetails,
    isModalSuccess,
    toastMessage,
    isToastVisible,
    openQuoteModal,
    closeQuoteModal,
    submitModalQuote,
    showToast
  }
}
