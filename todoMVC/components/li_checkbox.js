import fw from "../fwinstance.js"; // Importer l'instance du framework

// Créer un composant fonctionnel pour la case à cocher
const LiCheckbox = (itemId) => {
    // Fonction gestionnaire d'événement pour le clic sur la case à cocher
    const handleClick = (e) => {
        const clickedId = e.target.dataset.id; // ID de l'élément cliqué
        const checked = e.target.checked; // État de la case (cochée ou non)

        // Non nécessaire, car nous utilisons l'état pour mettre à jour le DOM
        /* if (checked) {
            e.target.parentElement.parentElement.classList.add("completed");
        } else {
            e.target.parentElement.parentElement.classList.remove("completed");
        } */

        // Obtenir la liste des éléments depuis l'état
        let { items } = fw.state.getState();

        // Mettre à jour l'état de l'élément correspondant
        items.map((item) => {
            if (item.id == clickedId) {
                item.completed = checked; // Mettre à jour l'état de complétion
            }
        });

        // Mettre à jour l'état global avec les nouveaux éléments
        fw.state.setState({ items });

        // Notifier les abonnés que l'état a changé
        fw.events.notify("stateChange");
    };

    // Obtenir les éléments depuis l'état
    let { items } = fw.state.getState();

    // Trouver l'élément correspondant à l'ID fourni
    let result = items.filter((obj) => {
        return obj.id === itemId;
    });

    let item = result[0]; // L'élément trouvé

    // Définir la case à cocher comme un nœud virtuel
    const liCheckbox = fw.dom.createVirtualNode("input", {
        attrs: {
            class: "toggle", // Classe CSS pour la case à cocher
            "data-id": itemId, // ID de l'élément (stocké dans un attribut de données)
            type: "checkbox", // Type d'entrée
            ...(item.completed && { checked: "true" }), // Marquer comme cochée si l'élément est complété
        },
        children: [""], // Aucun enfant pour la case à cocher
        listeners: {
            click: handleClick, // Écouteur d'événement pour le clic
        },
    });

    return liCheckbox; // Retourner le nœud virtuel
};

export default LiCheckbox; // Exporter le composant LiCheckbox
