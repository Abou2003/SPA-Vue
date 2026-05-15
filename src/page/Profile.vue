<template>
  <div>
    <h1>Profil utilisateur #{{ userId }}</h1>
    <!-- userId vient du paramètre :id dans l'URL -->

    <div>
      <!-- Liens vers d'autres profils -->
      <router-link :to="{ name: 'profile', params: { id: 1 } }">User 1 </router-link>
      <router-link :to="{ name: 'profile', params: { id: 2 } }">User 2 </router-link>
      <router-link :to="{ name: 'profile', params: { id: 3 } }">User 3 </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
// useRoute() donne accès à l'URL actuelle, ses paramètres, etc.

const userId = computed(() => route.params.id)
// computed() recalcule userId automatiquement si l'URL change

</script>