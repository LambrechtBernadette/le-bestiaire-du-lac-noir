<script setup>
import CreatureCard from '../components/CreatureCard.vue'
</script>
<!--Nous somme dans le fichier parent-->

<template>
  <main class="mx-auto max-w-6xl px-4 py-10">
    <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
        <div class="lg:col-span-2">
          <div class="mb-8 flex items-end justify-between">
            <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
            <p class="font-display text-xl tracking-widest text-algue">
              6 créatures à l'affiche
            </p>
          </div>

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
        </div>

        <!-- Résumé des favoris -->
        <aside
          class="relative h-fit border-y-4 border-abysse bg-abysse/80 px-9 py-5 lg:sticky lg:top-6"
        >
          <div class="film absolute inset-y-0 left-0 w-6" aria-hidden="true"></div>
          <div class="film absolute inset-y-0 right-0 w-6" aria-hidden="true"></div>

          <p class="font-display text-sm tracking-[0.4em] text-algue">
            SÉANCE DE MINUIT
          </p>
          <h2 class="font-title text-3xl text-ocre">Mes favoris</h2>
          <hr class="my-4 border-papier/20" />

          <ul class="space-y-3">
            <li class="flex items-center justify-between gap-2">
              <div>
                <p class="font-display text-xl leading-5 text-ocre">La Chose des roseaux</p>
                <p class="text-base text-papier/70">♥ 40 · ♠ 12</p>
              </div>
              <button
                type="button"
                aria-label="Retirer La Chose des roseaux des favoris"
                class="border border-papier/40 px-2 text-papier/70 hover:border-sang hover:text-sang"
              >
                ✕
              </button>
            </li>
            <li class="flex items-center justify-between gap-2">
              <div>
                <p class="font-display text-xl leading-5 text-ocre">Le Veilleur du phare</p>
                <p class="text-base text-papier/70">♥ 55 · ♠ 18</p>
              </div>
              <button
                type="button"
                aria-label="Retirer Le Veilleur du phare des favoris"
                class="border border-papier/40 px-2 text-papier/70 hover:border-sang hover:text-sang"
              >
                ✕
              </button>
            </li>
          </ul>

          <p class="hidden text-papier/70">
            Aucun favori pour l'instant. Qui oses-tu inviter à la séance ?
          </p>

          <dl class="mt-6 space-y-2 border-t-2 border-papier/20 pt-4">
            <div class="flex justify-between font-display text-xl tracking-widest">
              <dt>FAVORIS</dt>
              <dd class="text-ocre">2</dd>
            </div>
            <div class="flex justify-between font-display text-xl tracking-widest">
              <dt>PV TOTAUX</dt>
              <dd class="text-ocre">95</dd>
            </div>
            <div class="flex justify-between font-display text-xl tracking-widest">
              <dt>ATTAQUE TOTALE</dt>
              <dd class="text-ocre">30</dd>
            </div>
            <div class="flex justify-between font-display text-xl tracking-widest">
              <dt>ATTAQUE MOYENNE</dt>
              <dd class="text-ocre">15.0</dd>
            </div>
          </dl>
        </aside>
      </section>

    
  </main>
</template>