# Jour 7 : Page blanche

render ne prend pas de parametre : elle lit le texte du champ et la valeur du select.
elle filtre avec toLowerCase, includes et filter, puis trie la copie avec sort.
elle vide le <ul>, puis cree un <li> et un bouton <supprimer> pour chaque article. Si la liste est vide, elle affiche <aucun article>.
les events input et charge rappellent simplement render.
un seul ecouteur click sur le <ul> gere tous les coutons (delegation d evenements).

blocage: jai eu une erreur a cause d'un mauvais appendchild : on ajoute toujours le bouton dans le li, puis dans le ul.
aussi le tri decroissant ne fonctionnait pas, je l'ai corrige.
