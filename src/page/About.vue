<template>
  <div>
    <h1>À propos</h1>
    <p>
      Application SPA construite avec Vue.js 3 et Vue Router 4.
    </p>
    <p>
      La navbar n'a pas été rechargée lors de votre navigation ici.
      Seul le contenu central a changé, grâce à <router-view />.
    </p>

    <!-- On peut toujours utiliser router-link dans une page -->
    <router-link to="/">Retour à l'accueil</router-link>
  </div>
</template>