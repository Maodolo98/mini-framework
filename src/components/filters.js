import fw from "../fwinstance.js"; // Importer l'instance du framework
import { Li, Ul } from "./all.js"; // Importer les composants Li et Ul depuis le fichier all.js

// Fonction pour créer un élément <a> virtuel
const A = (attrs = {}, children = [], listeners = {}) =>
  fw.dom.createVirtualNode("a", {
    attrs: {
      ...attrs,
    },
    children,
    listeners,
  });

// Récupérer les routes définies dans le routeur
const routes = fw.router.routes;

// Fonction pour gérer la sélection du lien de filtre
const handleSelect = (e) => {
    // Sélectionner tous les liens de filtre
    const links = document.querySelectorAll(".filters a");
    // Retirer la classe 'selected' de tous les liens
    links.forEach((link) => link.classList.remove("selected"));
    // Ajouter la classe 'selected' au lien cliqué
    e.target.classList.add("selected");
};

// Créer le lien pour "All" (Tout)
const allLink = Li({}, [
  A({ href: "#"+routes[0].path }, [routes[0].component], {
    click: (e) => handleSelect(e),
  }),
]);

// Créer le lien pour "Active" (Actifs)
const activeLink = Li({}, [
  A({ href: "#"+routes[1].path }, [routes[1].component], {
    click: (e) => handleSelect(e),
  }),
]);

// Créer le lien pour "Completed" (Terminés)
const completedLink = Li({}, [
  A({ href: "#"+routes[2].path }, [routes[2].component], {
    click: (e) => handleSelect(e),
  }),
]);

// Créer une liste non ordonnée (ul) contenant les liens de filtre
export const filters = Ul({ class: "filters" }, [
  allLink,
  activeLink,
  completedLink,
]);
