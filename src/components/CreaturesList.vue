<script setup>
import CreatureCard from './CreatureCard.vue'

</script>

<template>
   <div class="grid gap-8 sm:grid-cols-2">
   <!-- Carte 1 -->
  <CreatureCard :creature= "{ id: 1, name: 'La chose des roseaux', type: 'Marais', legend: 'Ca bruisse dans les roseaux. Et ce n\'est pas le vent', hp: 40, attack: 12, defense: 6, isFavorite: true, }" />
  <!---: indique à Vue que je passe un objet JS, elle fournit le nom et la carte l'affiche-->

   <!-- Carte 2 -->
  <CreatureCard :creature= "{ id: 2, name: 'Le Veilleur du phare', type: 'spectre', legend: 'Son faisceau balaie le lac. Il cherche quelqu\'un', hp: 55, attack: 18, defense: 4, isFavorite: true, }" />   
   
   <!-- Carte 3 -->
   <CreatureCard :creature=" { id: 3, name: 'L\'écaileux du lac noir', type: 'lac', legend: 'Venue des profondeurs, elle n\'a jamais pardonné aux baigneurs.', hp: 80, attack: 25, defense: 15, isFavorite: false, }"/>
   <!-- Carte 4 -->
  <CreatureCard :creature="{ id:4, name: 'La Momie du grenier', type: 'Spectre', legend: 'Enroulée de bandelettes, elle attend dans la poussière', hp: 35, attack: 15, defense:20, isFavorite: false,}"/>
   <!-- Carte 5 -->
   <CreatureCard :creature="{ id:5, name: 'Le loup-garou du brouillard', type: 'Bête', legend: 'on l\'entends hurler quand la brume monte du marais', hp: 120, attack: 22, defense:18, isFavorite: false,}"/>
   <!-- Carte 6 -->
   <CreatureCard :creature="{ id:6, name: 'Le Savant maudit', type: 'Savant', legend: 'Il voulait réveiller les morts. Il a réveillé pire.', hp: 70, attack: 30, defense:10, isFavorite: false,}"/>
   </div>
</template>
