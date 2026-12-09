import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useBestiaryStore = defineStore('bestiary', () => {
  //useBestiaryStore() est la fonction qui donne accès à la mémoire du bestiaire, elle contient le tableau
  //créatures. on déclares créatures et on la rends accessible avec return.
  const creatures = ref([

    {
      id:1,
      name: 'La Chose des roseaux',
      type: 'Marais',
      legend: 'Ça bruisse dans les roseaux. Et ce n’est pas le vent.',
      hp: 40,
      attack: 12,
      defense: 6,
      isFavorite: false,
    },

    {
      id: 2,
      name: 'Le Veilleur du phare',
      type: 'Spectre',
      legend: 'Son faisceau balaie le lac. Il cherche quelqu’un.',
      hp: 55,
      attack: 18,
      defense: 4,
      isFavorite: false,
    },

    {
      id: 3,
      name: 'L\'écaileux du lac noir',
      type: 'Lac',
      legend: 'Venue des profondeurs, elle n\'a jamais pardonné aux baigneurs.',
      hp: 80,
      attack: 25,
      defense: 15,
      isFavorite: false,
    },

    {
      id:4,
      name: 'La Momie du grenier',
      type: 'Spectre',
      legend: 'Enroulée de bandelettes, elle attend dans la poussière',
      hp: 35,
      attack: 15,
      defense:20,
      isFavorite: false,
    },

    {

      id:5,
      name: 'Le loup-garou du brouillard',
      type: 'Bête',
      legend: 'on l\'entends hurler quand la brume monte du marais',
      hp: 120,
      attack: 22,
      defense:18,
      isFavorite: false,

    },


    {
      id:6,
      name: 'Le Savant maudit',
      type: 'Savant',
      legend: 'Il voulait réveiller les morts. Il a réveillé pire.',
      hp: 70,
      attack: 30,
      defense:10,
      isFavorite: false,

    },

  ])


  function toggleFavorite(id) {
    const creature = creatures.value.find(data => data.id === id)

    if (creature) {
      // Inverse le statut de favori de la créature trouvée.
      creature.isFavorite = !creature.isFavorite
    }
  }


  function remove(id) {
    creatures.value = creatures.value.filter((creature) => creature.id !==id)
  }

  const favorites = computed(() => creatures.value.filter((creature) => creature.isFavorite),)

  //Quand je cliques sur le cœur et que isFavorite change, Vue actualise la liste des favoris. La liste des favoris se reclacule à partir des créatures du bestiaire.

  const favoritesCount = computed(() => favorites.value.length)

  const totalHp = computed(() => favorites.value.reduce((total, creature) => total + creature.hp, 0),)

  //reduce fait l’addition des PV de tous les favoris, en partant de 0.
  //computed fait suivre le résultat quand la liste des favoris change.
  //reduce(...) parcourt ce tableau pour produire un seul nombre, il fait l'addition.
  //Par exemple, La Chose des roseaux donne un total de 40 PV. Si tu ajoutes Le Veilleur du phare, le total passe à 95 PV. Si tu retires La Chose, il redescend à 55 PV.
  //Tu modifies les favoris dans Pinia. Vue recalcule le total, et ton <dd> affiche le nouveau résultat.

  const totalAttack = computed(() =>
    favorites.value.reduce((total, creature) => total + creature.attack, 0),)

  const averageAttack = computed(() => {
    if (favoritesCount.value ===0){
      return 0
    }
    return totalAttack.value /  favoritesCount.value


  })
  //sert à ajouter une nouvelle créature au tableau creatures, InvocationView.vue vérififie la saisie, si un champ est invalide il affiche une erreur, si tout es valide il envoie les données à bestiary.addCreature(...)
  //bestiary.js ajoute la créature. L'action addCréature atribue le numéro 7, lui
  //donne isFavorite: false, et l'ajoute à creatures avec le push. Le compteur passe ensuite à 8 pour le prochain ajout. Le formulaire nous ramène au bestiaire. CreaturesList.vue lit déjà creatures dans Pinia. Sa boucle v-for affiche donc la nouvelle carte. MM logique pour Bannir,
  const nextId = ref(7)

  function addCreature(newCreature) {
    creatures.value.push({
      id: nextId.value,
      name: newCreature.name,
      type: newCreature.type,
      legend: newCreature.legend,
      hp: newCreature.hp,
      attack: newCreature.attack,
      defense: newCreature.defense,
      isFavorite: false,
    })
    nextId.value += 1
  }


  return { creatures, toggleFavorite, remove, favorites, favoritesCount, totalHp, totalAttack, averageAttack, addCreature }
})
