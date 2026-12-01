<script setup lang="ts">
import { useSiteModal } from '~/composables/useSiteModal'

const { toastMessage, isToastVisible } = useSiteModal()
</script>

<template>
  <div 
    id="toast" 
    :class="['toast-box fixed left-1/2 bottom-6 z-50 bg-gold-500 text-navy-950 px-6 py-3.5 rounded-xl font-heading font-bold text-sm shadow-2xl border border-navy-950/20', { 'show': isToastVisible }]"
  >
    {{ toastMessage }}
  </div>
</template>
