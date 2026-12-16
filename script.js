// Le script de tout le site, chargé par chaque page avec defer.
const cookieBanner = document.querySelector("#cookieBanner");
const acceptCookies = document.querySelector("#acceptCookies");
const rejectCookies = document.querySelector("#rejectCookies");
const closeCookies = document.querySelector("#closeCookies");

// Vérifie que le bouton des cookies existe sur cette page
if (acceptCookies && cookieBanner) {

    // Ferme la fenêtre lorsque le visiteur accepte les cookies
    acceptCookies.addEventListener("click", () => {
        cookieBanner.style.display = "none";
    });

}

// Vérifie que le bouton de refus existe sur cette page
if (rejectCookies && cookieBanner) {

    // Ferme la fenêtre lorsque le visiteur refuse les cookies
    rejectCookies.addEventListener("click", () => {
        cookieBanner.style.display = "none";
    });

}

// Ferme la fenêtre lors du clic sur la croix
closeCookies.addEventListener("click", () => {
    cookieBanner.style.display = "none";
});