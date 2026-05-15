// src/main.js
// Ce fichier est le POINT DE DÉPART de toute l'application.
// Il est exécuté en premier quand le navigateur charge l'app.

import { createApp } from 'vue'
// ↑ On importe la fonction qui crée l'application Vue

import App from './App.vue'
// ↑ On importe le composant racine (la "coquille" de l'app)

import router from './router/index.js'
// ↑ On importe le routeur que l'on a configuré dans router/index.js

createApp(App)
  .use(router)   // On branche Vue Router sur l'application
  .mount('#app') // On accroche l'app dans la div id="app" de index.html