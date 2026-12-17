// =====================================
// GESTION DE LA FENETRE DES COOKIES
// =====================================

// Récupération des éléments HTML
const cookieBanner = document.querySelector("#cookieBanner");
const acceptCookies = document.querySelector("#acceptCookies");
const rejectCookies = document.querySelector("#rejectCookies");
const closeCookies = document.querySelector("#closeCookies");

// Vérifie que la fenêtre des cookies existe
if (cookieBanner) {

    // Bouton pour accepter les cookies
    if (acceptCookies) {

        acceptCookies.addEventListener("click", () => {

            // Ferme la fenêtre
            cookieBanner.style.display = "none";

        });

    }

    // Bouton pour refuser les cookies mais qui les accepte quand-même 
    if (rejectCookies) {

        rejectCookies.addEventListener("click", () => {

            // Ferme la fenêtre
            cookieBanner.style.display = "none";

        });

    }

    // Bouton pour fermer avec la croix
    if (closeCookies) {

        closeCookies.addEventListener("click", () => {

            // Ferme la fenêtre
            cookieBanner.style.display = "none";

        });

    }

}


// =====================================
// ZOOM INTERACTIF DE LA CARTE DE TYRIE
// =====================================

// Récupère l'image de la carte
const carteTyrie = document.getElementById("carteTyrie");

// Vérifie que la carte existe sur la page
if (carteTyrie) {

    // Indique si le zoom est activé
    let zoomActif = false;

    // Active ou désactive le zoom avec le clic gauche
    carteTyrie.addEventListener("click", function () {

        // Change l'état du zoom
        zoomActif = !zoomActif;

        // Si le zoom est activé
        if (zoomActif) {

            // Ajoute la classe zoom
            carteTyrie.classList.add("zoom");

            // Centre le zoom
            carteTyrie.style.transformOrigin = "center center";

        } else {

            // Retire la classe zoom
            carteTyrie.classList.remove("zoom");

            // Replace l'image au centre
            carteTyrie.style.transformOrigin = "center center";

        }

    });

    // Déplacement de la zone observée avec la souris
    carteTyrie.parentElement.addEventListener("mousemove", function (event) {

        // Vérifie si le zoom est actif
        if (zoomActif) {

            // Récupère les dimensions du conteneur
            const rectangle = carteTyrie.parentElement.getBoundingClientRect();

            // Calcule la position horizontale
            const positionX = (event.clientX - rectangle.left) / rectangle.width * 100;

            // Calcule la position verticale
            const positionY = (event.clientY - rectangle.top) / rectangle.height * 100;

            // Limite les valeurs entre 0 et 100
            const x = Math.max(0, Math.min(100, positionX));
            const y = Math.max(0, Math.min(100, positionY));

            // Déplace le point central du zoom
            carteTyrie.style.transformOrigin = `${x}% ${y}%`;

        }

    });

}

// =====================================
// GESTION DU MODE CLAIR ET SOMBRE
// =====================================

// Récupère le bouton du changement de thème
const themeButton = document.querySelector("#themeButton");

// Récupère le thème enregistré dans le navigateur
const themeEnregistre = localStorage.getItem("theme");

// Vérifie si le mode sombre était activé
if (themeEnregistre === "sombre") {

    // Active automatiquement le mode sombre
    document.body.classList.add("dark-mode");

}

// Vérifie que le bouton existe sur la page
if (themeButton) {

    // Détecte le clic sur le bouton
    themeButton.addEventListener("click", () => {

        // Active ou désactive le mode sombre
        document.body.classList.toggle("dark-mode");

        // Vérifie si le mode sombre est maintenant actif
        if (document.body.classList.contains("dark-mode")) {

            // Enregistre le choix du mode sombre
            localStorage.setItem("theme", "sombre");

        } else {

            // Enregistre le choix du mode clair
            localStorage.setItem("theme", "clair");

        }

    });

}

// =====================================
// CHANGEMENT DE LANGUE FR / EN
// =====================================

// Récupère le bouton de changement de langue
const languageButton = document.querySelector("#languageButton");

// Vérifie que le bouton existe sur la page
if (languageButton) {

    // Détecte le clic sur le bouton
    languageButton.addEventListener("click", () => {

        // Récupère le nom du fichier HTML actuellement ouvert
        const pageActuelle = window.location.pathname.split("/").pop();

        // Associe chaque page française à sa version anglaise
        const pages = {
            "index.html": "index-en.html",
            "histoire_et_map.html": "histoire_et_map-en.html",
            "evenements.html": "evenements-en.html",

            "index-en.html": "index.html",
            "histoire_et_map-en.html": "histoire_et_map.html",
            "evenements-en.html": "evenements.html"
        };

        // Vérifie si la page actuelle possède une traduction
        if (pages[pageActuelle]) {

            // Redirige vers la version dans l'autre langue
            window.location.href = pages[pageActuelle];

        }

    });

}