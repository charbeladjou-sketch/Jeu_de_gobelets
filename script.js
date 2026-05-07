let scoreJoueur = 0;
let scoreOrdi = 0;
let bouleSous = 1;

let choixRestants = 10; 
let toursJoueur = 0;
let toursOrdi = 0;
let tourActuel = 1;

let joueurActif = "joueur"; // commence par le joueur

// Initialisation
window.onload = () => {
  activerClics();
  melanger(); // premier mélange
  majClignotement();
  majInfos();
};

// Active les clics sur les gobelets
function activerClics() {
  document.querySelectorAll(".gobelet").forEach((g, i) => {
    g.onclick = () => choisir(i + 1);
  });
}

// Mise à jour du clignotement
function majClignotement() {
  document.querySelectorAll(".figurine").forEach(f => f.classList.remove("active"));
  if (joueurActif === "joueur") {
    document.getElementById("figurineJoueur").classList.add("active");
  } else {
    document.getElementById("figurineOrdi").classList.add("active");
  }
}

// Mise à jour des infos (tour + choix restants)
function majInfos() {
  document.getElementById("tourActuel").innerText = tourActuel;
  document.getElementById("choixRestants").innerText = choixRestants;
}

// Mélange avec placement aléatoire de la boule
function melanger(callback) {
  bouleSous = Math.floor(Math.random() * 3) + 1;
  let boule = document.querySelector(".boule");
  document.getElementById("g" + bouleSous).appendChild(boule);
  boule.style.display = "none";

  let gobelets = document.querySelectorAll(".gobelet");
  gobelets.forEach(g => g.classList.add("melange"));
  setTimeout(() => {
    gobelets.forEach(g => g.classList.remove("melange"));
    majClignotement();
    if (callback) callback();
  }, 1000);
}

// Choix du joueur
function choisir(num) {
  if (joueurActif !== "joueur") return;

  let boule = document.querySelector(".boule");
  boule.style.display = "block";

  if (num === bouleSous) {
    scoreJoueur++;
    document.getElementById("scoreJoueur").innerText = scoreJoueur;
    document.getElementById("message").innerText = "🎉 Joueur a trouvé la boule et rejoue !";
    document.getElementById("logJoueur").innerHTML += `<p>Joueur a choisi ${num} → Trouvé ✅</p>`;
    choixRestants--;
    majInfos();
    if (choixRestants > 0) {
      setTimeout(() => melanger(() => {}), 1500);
    } else {
      finTour();
    }
  } else {
    document.getElementById("message").innerText = "😢 Joueur a raté, c’est au tour de l’ordinateur.";
    document.getElementById("logJoueur").innerHTML += `<p>Joueur a choisi ${num} → Raté ❌</p>`;
    joueurActif = "ordi";
    choixRestants--;
    majInfos();
    if (choixRestants > 0) {
      setTimeout(() => melanger(() => tourOrdi()), 1500);
    } else {
      finTour();
    }
  }
}

// Tour de l’ordinateur
function tourOrdi() {
  if (joueurActif !== "ordi") return;

  let choixOrdi = Math.floor(Math.random() * 3) + 1;
  let boule = document.querySelector(".boule");
  boule.style.display = "block";

  if (choixOrdi === bouleSous) {
    scoreOrdi++;
    document.getElementById("scoreOrdi").innerText = scoreOrdi;
    document.getElementById("message").innerText = `🤖 Ordinateur a trouvé la boule (gobelet ${choixOrdi}) et rejoue !`;
    document.getElementById("logOrdi").innerHTML += `<p>Ordinateur a choisi ${choixOrdi} → Trouvé ✅</p>`;
    choixRestants--;
    majInfos();
    if (choixRestants > 0) {
      setTimeout(() => melanger(() => tourOrdi()), 1500);
    } else {
      finTour();
    }
  } else {
    document.getElementById("message").innerText = `🤖 Ordinateur a raté (gobelet ${choixOrdi}), c’est au joueur.`;
    document.getElementById("logOrdi").innerHTML += `<p>Ordinateur a choisi ${choixOrdi} → Raté ❌</p>`;
    joueurActif = "joueur";
    choixRestants--;
    majInfos();
    if (choixRestants > 0) {
      setTimeout(() => melanger(() => {}), 1500);
    } else {
      finTour();
    }
  }
}

// Fin de tour
function finTour() {
  let message = "";
  if (scoreJoueur > scoreOrdi) {
    toursJoueur++;
    document.getElementById("toursJoueur").innerText = toursJoueur;
    message = `✅ Joueur remporte le tour ${tourActuel} avec ${scoreJoueur} points contre ${scoreOrdi}`;
  } else if (scoreOrdi > scoreJoueur) {
    toursOrdi++;
    document.getElementById("toursOrdi").innerText = toursOrdi;
    message = `✅ Ordinateur remporte le tour ${tourActuel} avec ${scoreOrdi} points contre ${scoreJoueur}`;
  } else {
    message = `⚖️ Égalité au tour ${tourActuel} (Joueur ${scoreJoueur} - Ordinateur ${scoreOrdi})`;
  }

  document.getElementById("message").innerText = message;

  // 🔑 Réinitialiser les scores du tour
  scoreJoueur = 0;
  scoreOrdi = 0;
  document.getElementById("scoreJoueur").innerText = scoreJoueur;
  document.getElementById("scoreOrdi").innerText = scoreOrdi;

  if (toursJoueur === 3 || toursOrdi === 3 || tourActuel === 5) {
    finPartie();
  } else {
    tourActuel++;
    choixRestants = 10;
    joueurActif = "joueur";
    majInfos();
    setTimeout(() => melanger(() => {}), 2000);
  }
}

// Fin de partie
function finPartie() {
  let message = "";
  if (toursJoueur > toursOrdi) {
    message = "🏆 Joueur gagne la partie !";
  } else if (toursOrdi > toursJoueur) {
    message = "🏆 Ordinateur gagne la partie !";
  } else {
    message = "🤝 La partie se termine par une égalité.";
  }

  document.getElementById("message").innerText = message + "\nClique sur un gobelet pour recommencer.";

  document.querySelectorAll(".gobelet").forEach(g => {
    g.onclick = () => recommencer();
  });
}

// Recommencer
function recommencer() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  toursJoueur = 0;
  toursOrdi = 0;
  tourActuel = 1;
  choixRestants = 10;
  joueurActif = "joueur";

  document.getElementById("scoreJoueur").innerText = scoreJoueur;
  document.getElementById("scoreOrdi").innerText = scoreOrdi;
  document.getElementById("toursJoueur").innerText = toursJoueur;
  document.getElementById("toursOrdi").innerText = toursOrdi;
  document.getElementById("message").innerText = "Nouvelle partie !";
  document.getElementById("logOrdi").innerHTML = "";
  document.getElementById("logJoueur").innerHTML = "";

  activerClics(); // 🔑 réattache les clics
  majInfos();
  setTimeout(() => melanger(() => {}), 1500); // 🔑 relance mélange
}
