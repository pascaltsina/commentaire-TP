script.js
//Vider le contenu du formulaire apres l'envoi
document.getElementById("comment-form").reset();
addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("comment-form").reset();
});
