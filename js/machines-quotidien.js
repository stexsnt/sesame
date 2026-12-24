"use strict";
/* Sésame — manipulations des dossiers « Le secret de tes messages » et « L'hameçonnage » (dossiers-quotidien.js).
   Chargé après machines.js. Mêmes conventions : un widget de questionnaire f(zone) renvoie { reveler() } ;
   une manipulation f(zone, ok) appelle ok(étoiles) quand l'objectif est atteint. */

/* Boutons à choix unique : appelle maj(indice) et marque le bouton choisi. */
function choixUnique(z, sel, maj, debut = 0) {
  const l = $$(sel, z), poser = k => { l.forEach((b, j) => b.setAttribute("aria-pressed", j === k)); maj(k); };
  l.forEach((b, k) => b.onclick = () => poser(k)); poser(debut);
}
const boutonsChoix = (noms, etiquette) => `<div class="actions choix-u" role="group" aria-label="${etiquette}">${noms.map(n => `<button class="btn secondaire">${n}</button>`).join("")}</div>`;

/* ---------- Le trajet d'un message ---------- */
function widgetTrajet(z) {
  const CLAIR = "Rendez-vous à 18 h au stade", C1 = "9f 3a c1 07 e8 5d 22 b4 61 0c", C2 = "4e d7 18 a9 73 f0 6b 95 2c 8a";
  const LIEUX = ["Téléphone d'Alice", "Réseau (Wi-Fi, opérateur)", "Serveur", "Réseau (Wi-Fi, opérateur)", "Téléphone de Bob"];
  const MODES = [
    { nom: "SMS", vu: [1, 1, 1, 1, 1], txt: "Aucune clé entre Alice et Bob. Le serveur est ici celui de l'opérateur." },
    { nom: "Messagerie ordinaire", vu: [1, C1, 1, C2, 1], txt: "Deux clés : une entre Alice et le serveur, une autre entre le serveur et Bob." },
    { nom: "De bout en bout", vu: [1, C1, C1, C1, 1], txt: "Une seule clé, que seuls les deux téléphones possèdent." },
  ];
  z.innerHTML = `<div class="machine">${boutonsChoix(MODES.map(m => m.nom), "Façon d'envoyer le message")}<ol class="trajet"></ol><p class="muet trajet-n" aria-live="polite"></p></div>`;
  choixUnique(z, ".choix-u button", k => {
    const m = MODES[k];
    $(".trajet", z).innerHTML = LIEUX.map((l, j) => `<li class="${m.vu[j] === 1 ? "lisible" : "scelle"}"><span class="tr-lieu">${l}</span><span class="tr-texte">${m.vu[j] === 1 ? "« " + CLAIR + " »" : m.vu[j]}</span><span class="tr-etat">${m.vu[j] === 1 ? "lisible" : "chiffré"}</span></li>`).join("");
    $(".trajet-n", z).textContent = m.txt;
  });
  return { reveler() {} };
}

/* ---------- Le cliquet : que lit Ève si elle copie les clés après le message n ? ---------- */
function widgetCliquet(z) {
  const QUI = "AABBAABA", NOMS = { A: "Alice", B: "Bob" };
  const SYS = [
    { nom: "Une seule clé", lit: () => true, txt: "La même clé sert du début à la fin." },
    { nom: "Cliquet simple", lit: (m, n) => m > n, txt: "Chaque clé est l'empreinte de la précédente, aussitôt effacée." },
    // Le téléphone d'Alice doit fabriquer un nouveau secret et le partager : un aller-retour, soit deux changements d'interlocuteur.
    { nom: "Double cliquet", lit: (m, n) => { let c = 0; for (let k = n; k < m; k++) if (QUI[k] !== QUI[k - 1]) c++; return m > n && c < 2; }, txt: "En plus, chaque réponse apporte un nouvel échange de Diffie et Hellman." },
  ]; let s = 0;
  z.innerHTML = `<div class="machine">${boutonsChoix(SYS.map(x => x.nom), "Système de clés")}
    <div class="reglage"><label for="cq-n">Clés copiées juste après le message</label><input id="cq-n" type="range" min="1" max="7" value="5"><output class="cle-val" id="cq-v"></output></div>
    <ol class="cliquet"></ol><p class="cq-bilan" aria-live="polite"></p></div>`;
  const maj = () => {
    const n = +$("#cq-n", z).value, l = [...QUI].map((q, k) => SYS[s].lit(k + 1, n)), nb = l.filter(Boolean).length;
    $("#cq-v", z).textContent = n;
    $(".cliquet", z).innerHTML = [...QUI].map((q, k) => `<li class="${l[k] ? "lisible" : "scelle"} ${q === "B" ? "bob" : ""}"><span>${k + 1}. ${NOMS[q]}</span><b>${l[k] ? "lisible" : "secret"}</b></li>${k + 1 === n ? `<li class="copie">Ève copie les clés ici</li>` : ""}`).join("");
    $(".cq-bilan", z).textContent = `${SYS[s].txt} Ève lit ${nb} message${nb > 1 ? "s" : ""} sur 8.`;
  };
  $("#cq-n", z).oninput = maj; choixUnique(z, ".choix-u button", k => { s = k; maj(); });
  return { reveler() {} };
}

/* ---------- Comparer deux numéros de sécurité ---------- */
function manipSecurite(z, ok) {
  const groupe = () => String(Math.floor(Math.random() * 1e5)).padStart(5, "0"), numero = () => Array.from({ length: 12 }, groupe);
  const autre = g => { let x; do x = groupe(); while (x === g); return x; };
  // Trois cas dans un ordre au hasard : identiques, clé remplacée, clé remplacée par une clé qui se ressemble aux deux bouts.
  const cas = [0, 1, 2].map(t => { const a = numero(); return { t, a, b: a.map((g, k) => t === 0 ? g : t === 1 ? (k < 6 ? g : autre(g)) : (k < 2 || k > 9 ? g : autre(g))) }; }).sort(() => Math.random() - .5);
  let k = 0, faux = 0;
  z.innerHTML = `<div class="machine"><p class="secu-n"></p><div class="secu-cols"><div><h3>Écran d'Alice</h3><p class="secu-num"></p></div><div><h3>Écran de Bob</h3><p class="secu-num"></p></div></div>
    <div class="actions"><button class="btn" data-r="1">Identiques</button><button class="btn" data-r="0">Différents</button></div><p class="retour-qcm" aria-live="polite"></p><ol class="fact-faits"></ol></div>`;
  const poser = () => { $(".secu-n", z).textContent = `Conversation ${k + 1} sur 3`; $$(".secu-num", z).forEach((p, j) => { p.innerHTML = (j ? cas[k].b : cas[k].a).map(g => `<span>${g}</span>`).join(" "); }); };
  $$("[data-r]", z).forEach(b => b.onclick = () => {
    const c = cas[k];
    if ((b.dataset.r === "1") !== (c.t === 0)) { faux++; $(".retour-qcm", z).textContent = c.t === 0 ? "Compare encore, groupe par groupe : en trouves-tu un seul qui diffère ?" : c.t === 1 ? "Pas si vite. Va jusqu'au dernier groupe." : "Le début et la fin se ressemblent. Et le milieu ?"; return; }
    $(".retour-qcm", z).textContent = "";
    $(".fact-faits", z).insertAdjacentHTML("beforeend", `<li>${c.t === 0 ? "Identiques : personne entre Alice et Bob." : c.t === 1 ? "Différents : une des deux clés a été remplacée." : "Différents au milieu seulement : ressemblance trompeuse."}</li>`);
    k++; if (k === 3) { $$("button", z).forEach(x => x.disabled = true); $(".secu-n", z).textContent = "Trois conversations vérifiées"; ok(Math.max(1, 3 - faux)); } else poser();
  });
  poser();
}

/* ---------- La boîte de réception : piège ou message honnête ? Tout est inventé. ---------- */
const BOITE = [
  { de: "SMS, numéro inconnu", txt: "Votre colis est bloqué. Réglez 1,99 € de frais avant ce soir pour éviter son retour.", lien: "https://colis-rapido.suivi-paiement.example/frais", piege: true, expl: "Une petite somme, une date limite, et une adresse qui appartient à suivi-paiement.example, pas à colis-rapido. Le vrai but est ton numéro de carte." },
  { de: "Vie scolaire, viescolaire@lycee-lovelace.example", txt: "La réunion entre parents et professeurs aura lieu le jeudi 14 janvier à 18 h, salle polyvalente. Aucune réponse n'est attendue.", piege: false, expl: "Pas de lien, pas d'urgence, rien à fournir. Un message qui ne demande rien prend peu de risques avec toi." },
  { de: "Banque des Tilleuls, alerte@verif-compte.example", txt: "Connexion suspecte. Votre compte sera fermé dans deux heures. Confirmez votre identité et votre code.", lien: "https://banque-tilleuls.example.verif-compte.example", piege: true, expl: "La peur et l'urgence, puis une demande de code. L'expéditeur et le lien appartiennent à verif-compte.example. Une banque ne demande jamais un code par message." },
  { de: "Médiathèque des Tilleuls, accueil@mediatheque-tilleuls.example", txt: "Le livre que vous avez réservé est arrivé. Il vous attend dix jours à l'accueil.", piege: false, expl: "Rien à cliquer, rien à payer. Si tu as un doute, il suffit de passer à l'accueil." },
  { de: "Message d'un nouveau numéro, qui se présente comme ton amie Lina", txt: "J'ai cassé mon téléphone, voici mon nouveau numéro ! Tu peux me renvoyer le code que tu viens de recevoir par SMS ? C'est pour récupérer mon compte.", piege: true, expl: "Le code reçu ouvre TON compte, pas le sien. Appelle Lina à son ancien numéro, ou parle-lui de vive voix, avant de répondre." },
  { de: "Application Vidéoplus", txt: "Nouvelle connexion à ton compte hier à 20 h 14, à Poitiers. Si c'est toi, tu n'as rien à faire. Sinon, ouvre l'application et change ton mot de passe.", piege: false, expl: "Le sujet inquiète, mais le message n'impose ni lien ni délai : il t'envoie vers l'application que tu connais déjà. C'est ainsi qu'écrit un service honnête." },
  { de: "Service des gagnants, bravo@cadeaux-gagnants.example", txt: "Félicitations ! Ton numéro a été tiré au sort : un téléphone t'attend. Il ne reste que trois lots. Un euro de port à régler par carte.", lien: "https://cadeaux-gagnants.example/lot", piege: true, expl: "On ne gagne pas à un tirage auquel on n'a pas participé. L'appât, la rareté, et une carte bancaire à donner." },
];
function manipBoite(z, ok) {
  let k = 0, faux = 0, attente = false;
  z.innerHTML = `<div class="machine boite"><p class="secu-n"></p><article class="courrier"></article>
    <div class="actions reponses"><button class="btn" data-r="1">Je me méfie</button><button class="btn" data-r="0">Rien d'anormal</button></div>
    <div class="boite-retour" aria-live="polite"></div></div>`;
  const poser = () => {
    const m = BOITE[k]; attente = false;
    $(".secu-n", z).textContent = `Message ${k + 1} sur ${BOITE.length}`;
    $(".courrier", z).innerHTML = `<p class="cr-de">${h(m.de)}</p><p class="cr-txt">${h(m.txt)}</p>${m.lien ? `<p class="cr-lien">${h(m.lien)}</p>` : ""}`;
    $(".boite-retour", z).innerHTML = ""; $$("[data-r]", z).forEach(b => b.disabled = false);
  };
  $$("[data-r]", z).forEach(b => b.onclick = () => {
    if (attente) return; attente = true; const m = BOITE[k], juste = (b.dataset.r === "1") === m.piege; if (!juste) faux++;
    $$("[data-r]", z).forEach(x => x.disabled = true); k++;
    const fin = k === BOITE.length;
    $(".boite-retour", z).innerHTML = `<p><strong>${juste ? "Bien vu." : m.piege ? "C'était un piège." : "Ce message était honnête."}</strong> ${h(m.expl)}</p>${fin ? "" : `<button class="btn" id="bo-suite">Message suivant</button>`}`;
    if (fin) ok(faux === 0 ? 3 : faux <= 2 ? 2 : 1); else { $("#bo-suite", z).onclick = poser; $("#bo-suite", z).focus({ preventScroll: true }); }
  });
  poser();
}

/* ---------- Trouver le nom de domaine d'une adresse ---------- */
const ADRESSES = [
  ["https://www.colis-rapido.example/suivi", "colis-rapido", "C'est bien le transporteur. « www » n'est qu'un préfixe."],
  ["https://colis-rapido.suivi-paiement.example/frais", "suivi-paiement", "Le propriétaire de suivi-paiement a écrit « colis-rapido » devant. Rien ne l'en empêche."],
  ["https://compte.banque-tilleuls.example/connexion", "banque-tilleuls", "C'est la vraie banque : elle a choisi elle-même le préfixe « compte »."],
  ["https://securite-connexion.example/banque-tilleuls.example/compte", "securite-connexion", "Le nom de la banque vient après la barre oblique : ce n'est que le nom d'une page."],
  ["https://banque-tilleuls.example.client-44.example/", "client-44", "Un nom complet, terminaison comprise, recopié devant le vrai. Lis toujours jusqu'à la barre oblique."],
];
function manipDomaines(z, ok) {
  let k = 0, faux = 0;
  z.innerHTML = `<div class="machine"><p class="secu-n"></p><p class="adresse-b"></p><p class="retour-qcm" aria-live="polite"></p><ol class="fact-faits dom-faits"></ol></div>`;
  const poser = () => {
    const [a, bon] = ADRESSES[k], i = a.indexOf("/", 8), hote = a.slice(8, i < 0 ? undefined : i), chemin = i < 0 ? "" : a.slice(i);
    $(".secu-n", z).textContent = `Adresse ${k + 1} sur ${ADRESSES.length}`;
    const bouts = (t, zone) => t.split(/([./])/).filter(x => x !== "").map(x => /^[./]$/.test(x) ? `<span>${x}</span>` : `<button data-z="${zone}">${h(x)}</button>`).join("");
    $(".adresse-b", z).innerHTML = `<span>https://</span>${bouts(hote, "h")}${bouts(chemin, "c")}`;
    const m = hote.split("."), rang = m.length - 2, boutons = $$('.adresse-b [data-z="h"]', z);
    $$(".adresse-b button", z).forEach(b => b.onclick = () => {
      const j = boutons.indexOf(b);
      if (j === rang) {
        $$(".adresse-b button", z).forEach(x => x.disabled = true); $(".retour-qcm", z).textContent = "";
        $(".dom-faits", z).insertAdjacentHTML("beforeend", `<li><b>${h(bon)}.example</b> ${h(ADRESSES[k][2])}</li>`);
        k++; if (k === ADRESSES.length) { b.classList.add("trouve"); ok(faux === 0 ? 3 : faux <= 3 ? 2 : 1); } else { poser(); $(".adresse-b button", z).focus({ preventScroll: true }); }
      } else { faux++; $(".retour-qcm", z).textContent = b.dataset.z === "c" ? "Ce morceau vient après la première barre oblique : c'est le nom d'une page." : j === m.length - 1 ? "C'est la terminaison. Le nom du propriétaire est juste avant." : "Ce morceau est choisi librement par le propriétaire du site. Lis à l'envers, depuis la première barre oblique."; }
    });
  };
  poser();
}

/* ---------- Trois façons de se connecter, sur le vrai site et sur la copie ---------- */
function widgetAcces(z) {
  const M = ["Mot de passe", "Mot de passe et code par SMS", "Clé d'accès"], T = [
    [["Il tape son mot de passe.", "Le site le compare à l'empreinte qu'il a gardée.", "Il est connecté."], ["Il tape son mot de passe.", "Le voleur le reçoit.", "Le voleur se connecte au vrai site, quand il veut."]],
    [["Il tape son mot de passe, puis le code reçu.", "Le site vérifie les deux.", "Il est connecté."], ["Il tape son mot de passe, puis le code reçu.", "Le voleur reçoit les deux, et les recopie dans la minute sur le vrai site.", "Le voleur est connecté."]],
    [["Le site envoie un défi, un nombre au hasard. Le téléphone demande un visage ou un code, puis signe le défi avec la clé privée.", "Le site vérifie la signature avec la clé publique.", "Il est connecté."], ["Le téléphone cherche une clé pour l'adresse affichée. Il n'en a pas : elle a été créée pour un autre nom de domaine.", "Le voleur ne reçoit rien.", "Personne n'est connecté."]],
  ]; let m = 0, s = 0;
  z.innerHTML = `<div class="machine"><div class="ac-m">${boutonsChoix(M, "Façon de se connecter")}</div><div class="ac-s">${boutonsChoix(["Sur le vrai site", "Sur la copie"], "Site visité")}</div><p class="ac-adr"></p><dl class="acces" aria-live="polite"></dl></div>`;
  const maj = () => {
    $(".ac-adr", z).textContent = s ? "https://banque-tilleuls.client-44.example" : "https://www.banque-tilleuls.example";
    const [a, b, c] = T[m][s];
    $(".acces", z).innerHTML = `<div><dt>Ton ami</dt><dd>${a}</dd></div><div><dt>${s ? "Le voleur" : "Le site"}</dt><dd>${b}</dd></div><div class="${s && m < 2 ? "perdu" : "sauf"}"><dt>Résultat</dt><dd>${c}</dd></div>`;
  };
  choixUnique(z, ".ac-m button", k => { m = k; maj(); }); choixUnique(z, ".ac-s button", k => { s = k; maj(); });
  return { reveler() {} };
}

Object.assign(MANIPS, { securite: manipSecurite, boite: manipBoite, domaines: manipDomaines });
Object.assign(WIDGETS_QUIZ, { trajet: widgetTrajet, cliquet: widgetCliquet, acces: widgetAcces });
Object.assign(VIGNETTES, {
  messagerie: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><path d="M14 26h58a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H38L24 80V68h-10a0 0 0 0 1 0 0V26z" class="v0"/><path d="M106 50H88M106 50v44H96v12L82 94H52a8 8 0 0 1-8-8v-6" class="v0"/><rect x="34" y="44" width="24" height="16" rx="3" class="vp"/><path d="M39 44v-5a7 7 0 0 1 14 0v5" class="v1"/></svg>`,
  hameconnage: `<svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><rect x="14" y="54" width="70" height="46" rx="5" class="v2"/><path d="M14 59l35 24 35-24" class="v0"/><path d="M92 12v50a16 16 0 0 1-32 0v-6l-8 9" class="v1"/><circle cx="92" cy="12" r="5" class="vp"/></svg>`,
});
