// src/router/index.js
// Crée le dossier "router" dans src/, puis ce fichier dedans.
// Ce fichier dit à Vue : "pour cette URL, affiche ce composant"

import { createRouter, createWebHistory } from 'vue-router'

// On importe tous les composants de pages
import Home from '@/page/Home.vue'
import About from '@/page/About.vue'
import Profile from '@/page/Profile.vue'
import NotFound from '@/page/NotFound.vue'

// Le tableau des routes : chaque objet = une URL + un composant
const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', name: 'about', component: About },
  { path: '/profile/:id', name: 'profile', component: Profile },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound }
  // ↑ Cette route DOIT être la dernière — elle capture tout le reste
]

const router = createRouter({
  history: createWebHistory(), // URLs propres : /about (pas /#/about)
  routes
 
})

export default router