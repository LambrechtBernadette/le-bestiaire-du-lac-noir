<script setup>
import CreatureCard from './CreatureCard.vue'
import { useBestiaryStore } from '../stores/bestiary.js'

const bestiary = useBestiaryStore()
//on récupère le store 


</script>

<template>

   <div class="grid gap-8 sm:grid-cols-2">
      <CreatureCard
      v-for="creature in bestiary.creatures"
      :key="creature.id"
      :creature="creature"
   />
   <!-- boucle de Liste des créatures  -->
   </div>
</template>
