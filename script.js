const compte = document.getElementById("compte");
const plus = document.getElementById("btn-plus");
const moin = document.getElementById("btn-moin");
const message = document.getElementById("message");

const MIN = 0;
const MAX = 5;

let v = 0;

function mettreAJourAffichage() {
  compte.textContent = v;
  compte.className = `compteur compte-${v}`;

  if (v === MIN) {
    message.textContent = "Valeur minimale atteinte";
  } else if (v === MAX) {
    message.textContent = "Valeur maximale atteinte";
  } else if (v <= 2) {
    message.textContent = "Valeur basse";
  } else if (v === 3) {
    message.textContent = "Valeur neutre";
  } else {
    message.textContent = "Valeur élevée";
  }
}

function diminuer() {
  if (v > MIN) {
    v--;
    mettreAJourAffichage();
  }
}

function augmenter() {
  if (v < MAX) {
    v++;
    mettreAJourAffichage();
  }
}

moin.addEventListener("click", diminuer);
plus.addEventListener("click", augmenter);

mettreAJourAffichage();