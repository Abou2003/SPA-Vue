<template>
  <div>
    <h1>404 — Page introuvable</h1>

    <!-- $route est accessible directement dans le template -->
    <!-- sans avoir à l'importer dans <script setup> -->
    <p>
      L'URL <code>{{ $route.path }}</code> n'existe pas.
    </p>

    <router-link to="/">Retour à l'accueil</router-link>
  </div>
</template>