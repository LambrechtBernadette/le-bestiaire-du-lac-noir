import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // Le chemin après # est géré par le navigateur, ce qui facilite l’hébergement statique.
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'bestiary',
      // La vue est chargée lorsque le routeur en a besoin.
      component: () => import('../views/BestiaryView.vue'),
    },

    {
      path: '/invoquer',
      name: 'invocation',
      // La vue est chargée lorsque le routeur en a besoin.
      component: () => import('../views/InvocationView.vue'),
    },
  ],
})

export default router
//permet à main.js d’importer le routeur. Ensuite, app.use(router) l’installe dans l’application.