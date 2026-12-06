import { ref } from 'vue'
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

    return {creatures, toggleFavorite, remove }
})
