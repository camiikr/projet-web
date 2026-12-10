// Le script de tout le site, chargé par chaque page avec defer.
const cookieBanner = document.querySelector("#cookieBanner");
const acceptCookies = document.querySelector("#acceptCookies");
const rejectCookies = document.querySelector("#rejectCookies");
const closeCookies = document.querySelector("#closeCookies");

// Ferme la fenêtre lors du clic sur Accepter
acceptCookies.addEventListener("click", () => {
    cookieBanner.style.display = "none";
});

// Ferme la fenêtre lors du clic sur Refuser
rejectCookies.addEventListener("click", () => {
    cookieBanner.style.display = "none";
});

// Ferme la fenêtre lors du clic sur la croix
closeCookies.addEventListener("click", () => {
    cookieBanner.style.display = "none";
});