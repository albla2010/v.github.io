const recettes = [

    {
        nom: "Churros",
        lien: "recettes/recette-churros.html"
    },

    {
        nom: "Crêpes classiques",
        lien: "recettes/recette-crepes-classiques.html"
    },

    {
        nom: "Gaufres croustillantes",
        lien: "recettes/recette-gaufres-croustillantes.html"
    },

    {
        nom: "Gaufres liégeoises",
        lien: "recettes/recette-gaufres-liegeoises.html"
    },

    {
        nom: "Pancakes bananes myrtilles healthy",
        lien: "recettes/recette-pancakes-bananes-myrtilles-healthy.html"
    },

    {
        nom: "Pancakes bananes sans sucre",
        lien: "recettes/recette-pancakes-bananes-sans-sucre.html"
    },

    {
        nom: "Pancakes fluffy",
        lien: "recettes/recette-pancakes-fluffy.html"
    }

];

const recherche = document.getElementById("recherche");
const resultats = document.getElementById("resultats-recherche");

recherche.addEventListener("input", function () {

    const texte = recherche.value.toLowerCase().trim();

    resultats.innerHTML = "";

    if (texte === "") {
        return;
    }

    const recettesTrouvees = recettes.filter(function(recette){

        return recette.nom.toLowerCase().includes(texte);

    });

    if(recettesTrouvees.length === 0){

        resultats.innerHTML =
        "<p>Aucune recette trouvée </p>";

        return;

    }

    recettesTrouvees.forEach(function(recette){

        resultats.innerHTML +=

        `<a class="resultat" href="${recette.lien}">
            🍰 ${recette.nom}
        </a>`;

    });

});
const boutonRetour = document.getElementById("retour-haut");

window.addEventListener("scroll", function(){

    if(window.scrollY > 400){

        boutonRetour.classList.add("visible");

    }

    else{

        boutonRetour.classList.remove("visible");

    }

});

boutonRetour.addEventListener("click", function(e){

    e.preventDefault();

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});