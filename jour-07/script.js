const articles =  [
    { titre: "Pc portable", prix: 3000 },
    { titre: "Casque bleutoth", prix: 1000 },
    { titre: "Souris bleutoth", prix: 100 },
    { titre: "Webcam", prix: 500 },
    { titre: "Ecran", prix: 1300 },
];

const champ = document.getElementById("recherche");
const select = document.getElementById("tri");
const ul = document.getElementById("liste");

function render() {
    const texte = champ.value.toLowerCase();

    const resultats = articles.filter((a) =>
    a.titre.toLocaleLowerCase().includes(texte)
    );

    if (select.value === "asc") {
        resultats.sort((a, b) => a.prix - b.prix);
    } else {
        resultats.sort((a, b) => b.prix - a.prix);
    }

    ul.textContent = "";  

    if (resultats.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Aucun article";
        ul.appendChild(li);
        return;
    }

    resultats.forEach((article) => {
        const li = document.createElement("li");
        li.textContent = `${article.titre} - ${article.prix} DH`;

        const bouton = document.createElement("button");
        bouton.textContent = "Supprimer";
        bouton.dataset.set = article.id;

        li.appendChild(bouton);
        ul.appendChild(li);
    });
}

champ.addEventListener("input", render);
select.addEventListener("change", render);


ul.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        const id = Number(event.target.dataset.id);
        articles = articles.filter((a) => a.id !== id);
        render();
    }
});

render();