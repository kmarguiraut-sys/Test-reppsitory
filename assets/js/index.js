// quand on fait du vanilla JS, la première à fire, c'est d'attendre que tout le contenu de la page soit chargé !
// en vanilla JS, la page est automatiquement désignée par une variable : document.

// const $ = document;
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded");
  // tout ce que vous ferez en vanilla JS sera dans le scope de cette callback !

  // pour récupérer les coeur, on les cible grâce à leur classe (ne pas oublier de stocket l'info);
  const hearts = document.querySelectorAll(".heart");
  hearts.forEach((element) => {
    element.addEventListener("click", () => {
      // console.log("clicked");
      // console.log(element.classList); // ['heart', 'red', value: 'heart red']
      if (element.classList.contains("red")) {
        element.classList.remove("red");
      } else {
        element.classList.add("red");
      }
    });
  });
});
