<script setup>
import { useBestiaryStore } from '../stores/bestiary';
const bestiary = useBestiaryStore()

defineProps({
    creature: {
        type: Object,
        required: true,

    },

    
})
// la prop creature fournit les données propres à chaque carte, true c'est pour rendre la carte obligatoire elle en a besoin pour afficher des infomations comme creature.name.
//nous sommes dans l'enfant et sont parent est BestiaryView.vue
</script>

<template> 

 <article
            class="paper -rotate-1 border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
          >
            <header class="flex items-start justify-between gap-2">
              <div>
                <p class="font-display text-sm tracking-widest text-encre/60">
                  N° {{ String(creature.id) }}
                  <!--ci dessus on récupère l'identifiant envoyé par le parent BestiaryView.vue 'id' on transforme le nomgre :3 en texte "3"--> 
                </p>
                <h3 class="font-display text-3xl leading-none text-sang">
                  {{ creature.name }} 
                </h3>
              </div>
              <span
                class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
                >{{ creature.type }}</span
              >
            </header>
            <p class="my-3 border-y border-encre/30 py-2 text-base italic">
              {{ creature.legend }}
            </p>
            <dl class="grid grid-cols-3 gap-2 text-center">
              <div class="border-2 border-encre p-1">
                <dt class="font-display text-sm tracking-widest">♥ PV</dt>
                <dd class="font-display text-3xl leading-none">{{ creature.hp }}</dd>
              </div>
              <div class="border-2 border-encre p-1">
                <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
                <dd class="font-display text-3xl leading-none">{{ creature.attack }}</dd>
              </div>
              <div class="border-2 border-encre p-1">
                <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
                <dd class="font-display text-3xl leading-none">{{ creature.defense }}</dd>
              </div>
            </dl>
            <div class="mt-4 flex gap-2">
                <!---Le parent fournit isFavorite : si la créature est favorite on affiche "en favori" sinon on affiche "ajouter aux favoris"-->
              <button
                v-if="creature.isFavorite"
                type="button"
                @click="bestiary.toggleFavorite(creature.id)"
                class="flex-1 border-2 border-sang bg-sang px-2 py-2 font-display text-lg tracking-widest text-papier"
              >
                ♥ En favori
              </button>
              <button
                v-else
                type="button"
                @click="bestiary.toggleFavorite(creature.id)"
                class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
              >
                ♡ Ajouter aux favoris
              </button>
              <button
                type="button"
                @click="bestiary.remove(creature.id)"
                :aria-label="'Bannir ' + creature.name"
                class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
              >
                <!-- je garde les attributs des boutons car le composant a déjà const bestiary = useBestiaryStore() dans son <script setup>. -->
                ✕ Bannir
              </button>
            </div>
          </article>





</template>
