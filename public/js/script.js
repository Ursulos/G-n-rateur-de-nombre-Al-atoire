// Sélection des éléments
const bouton = document.getElementById("btn");
const affichage = document.getElementById("nombre");

// Fonction pour générer un nombre aléatoire entre 1 et 100
function genererNombre() {
    const nombre = Math.floor(Math.random() * 100) + 1;
    affichage.textContent = nombre;
    // petite animation
    affichage.classList.add("animate"); 
    setTimeout(() => { 
        affichage.classList.remove("animate"); 
    }, 300);
}

// Ajouter un événement click au bouton
bouton.addEventListener("click", genererNombre);

// Optionnel : générer un nombre au chargement
genererNombre();