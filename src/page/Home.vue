<!-- src/pages/Home.vue -->
<!-- Crée le dossier "pages" dans src/, puis ce fichier dedans -->
<!-- Affiché quand l'URL est exactement "/" -->

<template>
  <div>
    <h1>Bienvenue sur notre SPA !</h1>
    <p>Navigation sans rechargement grâce à Vue Router.</p>

    <!-- Navigation par code depuis un bouton -->
    <button @click="allerVersLeProfile">
      Voir le profil utilisateur 5
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
// useRouter() donne accès au routeur pour naviguer par code

function allerVersLeProfile() {
  // Navigue vers /profile/42 sans recharger la page
  router.push({ name: 'profile', params: { id: 1 } })
}
</script>


