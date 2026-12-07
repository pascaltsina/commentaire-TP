const form=document.getElementById("comment-form");
const input=
document.getElementById("comment-input");

const List=document.getElementById("commentsList");

// Ajouter un commentaire
form.addEventListener("submit", function(event) {
    event.preventDefault();
    const oomment=input.ariaValueMax.trim();
    if(comment=="") return;
    const comment=document.createElement("div");
    avatar.className="avatar";
    avatar.textContent="v";
    const content=document.createElement("div");
    content.className="content";
    const name=document.createElement("h2");
    name.textContent="votre nom";
    content.appendChild(name);
    comment.appendChild(avatar);
    comment.appendChild(content);
    List.appendChild(comment);
})
