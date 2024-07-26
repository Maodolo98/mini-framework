import { Footer } from "./components/footer.js";
import { Header } from "./components/header.js";
import { ToDo } from "./components/todos.js";
import fw from "./fwinstance.js";

const App = (attrs = {}, children = []) =>
    fw.dom.createVirtualNode("section", {
        attrs: {
            ...attrs, // Fusionne les attributs passés en paramètre
        },
        children, // Ajoute les enfants passés en paramètre
    });

// Configure l'application avec les composants importés
const myApp = App({ id: "app", class: "todoapp" }, [Header, ToDo, Footer]);

// Monte l'application dans le DOM
fw.dom.mount(document.getElementById("app"), myApp);
