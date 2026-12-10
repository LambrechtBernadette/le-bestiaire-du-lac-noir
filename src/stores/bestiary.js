import { computed, ref, watch } from 'vue'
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

  function isSavedCreatureValid(creature, nextId) {
    if (!creature) return false

    const texts = [creature.name, creature.type, creature.legend]
    const numbers = [creature.hp, creature.attack, creature.defense]

    return (
      Number.isInteger(creature.id) &&
      creature.id > 0 &&
      creature.id < nextId &&
      texts.every((text) => typeof text === 'string') &&
      numbers.every((number) => Number.isFinite(number)) &&
      typeof creature.isFavorite === 'boolean'
    )
  }

  try {
    const savedText = localStorage.getItem('bestiaire-v1')
    //getItem cherche la sauvegarde. S’il ne trouve rien, il renvoie null et le store garde les six créatures de départ.Ouvre ton Bestiaire à http://localhost:5173/#/ et mets une créature en favori pour déclencher la sauvegarde.
    //faire inspecter la page → Stockage local → http://localhost:5173.
    //Chercher bestiaire-v1 dans la colonne Clé. Sa valeur contient la liste des créatures et nextId.
    if (savedText !== null) {
      const saved = JSON.parse(savedText)
      //JSON.parse fait l’inverse de JSON.stringify : il transforme le texte sauvegardé en objet JavaScript

      if (
        saved &&
        Array.isArray(saved.creatures) &&
        Number.isInteger(saved.nextId) &&
        saved.nextId >= 7 &&
        saved.creatures.every((creature) => isSavedCreatureValid(creature, saved.nextId))
      ) {
        creatures.value = saved.creatures
        nextId.value = saved.nextId
      }
      //Les deux affectations remettent dans Pinia la liste sauvegardée et le prochain numéro. Les favoris sont déjà dans la liste, grâce à isFavorite
    }
  } catch {
    // Conserve les valeurs par défaut si la sauvegarde ne peut pas être lue.
  }

  function addCreature(newCreature) {
    creatures.value.push({
      ...newCreature,
      id: nextId.value,
      isFavorite: false,
    })
    //les ... recopient les champs de l'objet newCreature dans le nouvel objet. On écrit id et isFavorite après pour quele store fixe lui-même le numéro et le statur de départ

    nextId.value += 1
  }
  watch(
    [creatures, nextId],
    //indique les deux données à surveiller.
    () => {
      const save = {
        creatures: creatures.value,
        nextId: nextId.value,
      }

      localStorage.setItem('bestiaire-v1', JSON.stringify(save))
      //Json tansforme l'ojet en texte, le format que localStorage peut conserver. bestiaire-v1 est le nom sous lequel on retrouvera cette sauvegarde
    },
    { deep: true },
  )
  //si je clique sur le coeur d'une carte, Pinia change isFavorite à l'intérieur de l'objet de cette creature, grâce à deep: true, watch voit ce changement même si le tableau reste le même. Il lance alors la saugevarde.
  //En résumé : Le formulaire envoie une créature à Pinia. Pinia lui donne un numéro et l’ajoute à la liste. watch déclenche la sauvegarde quand la liste change. Au rechargement, je restaure la liste et le prochain numéro.

  return { creatures, toggleFavorite, remove, favorites, favoritesCount, totalHp, totalAttack, averageAttack, addCreature }
})
