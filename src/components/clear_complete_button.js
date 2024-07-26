import fw from "../fwinstance.js"; // Importer l'instance du framework

// Fonction pour gérer le clic sur le bouton
const handleClick = () => {
  let { items } = fw.state.getState(); // Récupérer les éléments de l'état

  // Filtrer les éléments pour ne garder que ceux qui ne sont pas complétés
  items = items.filter((item) => !item.completed);

  // Mettre à jour l'état du framework avec les éléments filtrés
  fw.state.setState({ items });

  // Notifier les abonnés de la modification de l'état
  fw.events.notify("stateChange");
};

// Créer un noeud virtuel pour le bouton "Clear completed"
const ClearCompleteButton = fw.dom.createVirtualNode("button", {
  attrs: { class: "clear-completed" }, // Attributs du bouton
  children: ["Clear completed"], // Texte affiché sur le bouton
  listeners: {
    click: handleClick, // Gestionnaire d'événement pour le clic
  },
});

export default ClearCompleteButton; // Exporter le bouton pour utilisation dans d'autres parties du code
