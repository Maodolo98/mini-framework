import fw from "../fwinstance.js"; // Importer l'instance du framework

// Fonction pour créer un bouton de suppression pour un élément donné
const DeleteButton = (itemId) => {
    // Fonction de gestion du clic sur le bouton
    const handleClick = (e) => {
        itemId = e.target.dataset.id; // Récupérer l'ID de l'élément à supprimer depuis les données de l'événement
        let { items } = fw.state.getState(); // Récupérer la liste des éléments de l'état

        // Filtrer les éléments pour supprimer celui qui a l'ID correspondant
        items = items.filter((obj) => obj.id !== itemId);

        // Mettre à jour l'état avec la liste d'éléments modifiée
        fw.state.setState({ items });

        // Notifier les abonnés que l'état a changé
        fw.events.notify("stateChange");
    };

    // Créer un noeud virtuel pour le bouton de suppression
    return fw.dom.createVirtualNode("button", {
        attrs: { class: "destroy", "data-id": itemId }, // Attributs du bouton : classe CSS et ID de l'élément à supprimer
        children: [], // Pas de texte ou de contenu à l'intérieur du bouton
        listeners: {
            click: handleClick, // Gestionnaire d'événement pour le clic, qui appelle la fonction handleClick
        },
    });
};

export default DeleteButton; // Exporter la fonction pour l'utiliser dans d'autres parties de l'application
