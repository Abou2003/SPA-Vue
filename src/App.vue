<!-- src/App.vue -->
<!-- La "coquille" permanente : navbar + zone de contenu + footer -->
<!-- Ce fichier NE CHANGE JAMAIS lors de la navigation -->

<template>
  <nav class="navbar">
    <!-- router-link = lien sans rechargement de page -->
    <router-link to="/">Accueil</router-link>
    <router-link to="/about">About</router-link>
    <router-link to="/profile/1">Profil</router-link>
  </nav>

  <main>
    <!-- ICI : seul cet endroit change selon l'URL -->
    <!-- Vue Router remplace cette balise par la bonne page -->
    <router-view />
  </main>

  <footer>
    <p>2025 Mon App</p>
    </footer>
</template>

<style scoped>
/* scoped = ce CSS s'applique UNIQUEMENT à ce composant */
.navbar { display: flex; gap: 1rem; padding: 1rem; background: #2c3e50; }
.navbar a { color: white; text-decoration: none; padding: 0.5rem 1rem; border-radius: 4px; }
/* Vue ajoute automatiquement cette classe au lien de la page active */
.navbar a.router-link-active { background: #42b883; } 
</style>
