<script setup>
//prépare la variable
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useBestiaryStore } from '../stores/bestiary.js'

const router = useRouter()
const bestiary = useBestiaryStore()
// bestiary sert à ajouter la créature. router sert à revenir au bestiaire

const name = ref('')
const type = ref('Lac')
const hp = ref('')
const attack = ref('')
const defense = ref('')
const legend = ref('')

const nameError = ref('')
//gère les erreurs d'entrée du nom des bestioles
const hpError = ref('')
//gère les erreurs d'entrée des hp
const attackError = ref('')
//gère les erreurs des attaques
const defenseError = ref('')
//gère les erreurs des défenses
const legendError = ref('')

function validateForm() {
  const cleanName = name.value.trim()

  nameError.value = cleanName.length < 2 || cleanName.length > 30
    ? 'Le nom doit contenir entre 2 et 30 caract?res.'
    : ''
  hpError.value = !Number.isFinite(hp.value) || hp.value < 1 || hp.value > 200
    ? 'Les PV doivent ?tre un nombre entre 1 et 200.'
    : ''
  attackError.value = !Number.isFinite(attack.value) || attack.value < 0 || attack.value > 50
    ? "L'attaque doit ?tre un nombre entre 0 et 50."
    : ''
  defenseError.value = !Number.isFinite(defense.value) || defense.value < 0 || defense.value > 50
    ? 'La d?fense doit ?tre un nombre entre 0 et 50.'
    : ''
  legendError.value = legend.value.length > 80
    ? 'La l?gende ne doit pas d?passer 80 caract?res.'
    : ''

  if (nameError.value || hpError.value || attackError.value || defenseError.value || legendError.value) {
    return
  }

  bestiary.addCreature({
    name: cleanName,
    type: type.value,
    hp: hp.value,
    attack: attack.value,
    defense: defense.value,
    legend: legend.value,
  })

  router.push({ name: 'bestiary' })
}
</script>

<template>
  <section id="invocation" class="mx-auto mt-20 max-w-xl">
    <h1 class="poster-title mb-8 font-title text-4xl text-ocre">
      Invoquer une créature
    </h1>

    <form @submit.prevent="validateForm"
      class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
    >
      <span
        class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
        >DOSSIER CONFIDENTIEL</span
      >

      <div>
        <label for="nom" class="block font-display text-xl tracking-widest"
          >Nom</label>

        <input
          id="nom"
          v-model="name"
          type="text"
          placeholder="Ex. : L'Ombre du ponton"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
        />
        <p v-if="nameError" class="mt-1 text-base text-sang">{{ nameError }}</p>
      </div>

      <div>
        <label for="type" class="block font-display text-xl tracking-widest"
          >Type</label
        >
        <select
          id="type"
          v-model="type"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        >
          <option>Lac</option>
          <option>Marais</option>
          <option>Spectre</option>
          <option>Bête</option>
          <option>Savant</option>
        </select>
      </div>

      <div class="grid grid-cols-3 gap-4">
        <div>
          <label for="pv" class="block font-display text-xl tracking-widest"
            >♥ PV</label
          >
          <input
            id="pv"
            v-model.number="hp"
            type="number"
            step="any"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
          <p v-if="hpError" class="mt-1 text-base text-sang">{{ hpError }}</p>
          <!--affiche un mesage d'erreur si le nombre des hp est 201 donc <200 et par ex 40 c'est ok-->
        </div>
        <div>
          <label for="atk" class="block font-display text-xl tracking-widest"
            >♠ Attaque</label
          >
          <input
            id="atk"
            v-model.number="attack"
            type="number"
            step="any"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
          <p v-if="attackError" class="mt-1 text-base text-sang">{{ attackError }}</p>
          <!--pour faire le test dans la fiche d'invocation pour les points de d'attaque-->
        </div>
        <div>
          <label for="def" class="block font-display text-xl tracking-widest"
            >♦ Défense</label
          >
          <input
            id="def"
            v-model.number="defense"
            type="number"
            step="any"
            class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
          />
          <!--pour faire le test dans la fiche d'invocation pour les points de défense-->
          <p v-if="defenseError" class="mt-1 text-base text-sang">{{ defenseError }}</p>

        </div>
      </div>

      <div>
        <label
          for="legende"
          class="block font-display text-xl tracking-widest"
          >Légende (facultatif)</label
        >
        <textarea
          id="legende"
          v-model="legend"
          rows="3"
          placeholder="Une phrase qui fait frissonner…"
          class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
        ></textarea>
        <!--pour faire le test dans la fiche d'invocation pour que le texte ne dépasse pas 80 caractères-->
        <p v-if="legendError" class="mt-1 text-base text-sang">{{ legendError }}</p>
      </div>

      <div class="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
        >
          ☠ Invoquer
        </button>
        <RouterLink
          :to="{ name: 'bestiary' }"
          class="text-encre/70 hover:text-sang"
        >
          ← Retour au bestiaire
        </RouterLink>
      </div>
    </form>
  </section>
</template>
