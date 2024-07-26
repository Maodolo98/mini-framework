import { All } from "./all.js"; // Importer le composant qui affiche la liste des tâches
import fw from "../fwinstance.js"; // Importer l'instance du framework

// Fonction pour créer un nœud virtuel de type <section>
const ToDos = (attrs = {}, children = []) =>
    fw.dom.createVirtualNode("section", {
        attrs: {
            ...attrs,
        },
        children,
    });

// Fonction pour créer la case à cocher pour marquer toutes les tâches comme complètes
const Input = () => {
    const handleClick = (e) => {
        // Obtenir les éléments actuels depuis l'état
        let { items } = fw.state.getState();
        const checked = e.target.checked; // État de la case à cocher (coche ou décoche)

        // Mettre à jour chaque tâche en fonction de l'état de la case à cocher
        items.map((item) => {
            item.completed = checked;
        });

        // Mettre également à jour les cases à cocher dans le DOM
        let domCheckboxes = document.getElementsByClassName("toggle");
        for (let checkbox of domCheckboxes) {
            checkbox.checked = checked;
        }
        
        // Mettre à jour l'état global et notifier pour mettre à jour le DOM
        fw.state.setState({ items });
        fw.events.notify("stateChange");
    };

    // Vérifier si toutes les tâches sont complètes
    let allChecked = items.every(obj => obj.completed);

    // Retourner le nœud virtuel pour la case à cocher
    return fw.dom.createVirtualNode("input", {
        attrs: { 
            id: "toggle-all", // ID de la case à cocher
            class: "toggle-all", // Classe CSS pour la case à cocher
            type: "checkbox", // Type d'entrée
            ...(allChecked && { checked: "true" }), // Marquer comme cochée si toutes les tâches sont complètes
        },
        children: [],
        listeners: {
            click: handleClick // Gestionnaire d'événement pour le clic
        }
    });
}

// Fonction pour créer un nœud virtuel de type <label>
const Label = (attrs = {}, children = []) =>
    fw.dom.createVirtualNode("label", {
        attrs: {
            ...attrs,
        },
        children,
    });

// Exporter le composant principal de la section ToDo
export const ToDo = ToDos(
    { class: "main" }, // Attributs pour la section
    [Input(), // Ajouter la case à cocher
    Label({ for: "toggle-all" }, ["Mark all as complete"]), // Ajouter l'étiquette pour la case à cocher
    All] // Ajouter le composant All pour afficher la liste des tâches
);
