// Contrôle de mise en page, du téléphone au très grand écran : rien ne dépasse à droite, les titres partagent le bord
// gauche de l'en-tête, aucun paragraphe n'est écrasé dans une colonne étroite. À chaque envoi, avant la publication.
// Usage : node largeurs.mjs DOSSIER_DU_SITE   (Playwright requis ; CHROMIUM : chemin d'un navigateur déjà installé)
import { chromium } from "playwright"; import { spawn } from "child_process";
const dossier = process.argv[2] || ".", port = 8600 + Math.floor(Math.random() * 300), url = `http://127.0.0.1:${port}/`;
const serveur = spawn("python3", ["-m", "http.server", String(port), "-d", dossier], { stdio: "ignore" }); await new Promise(r => setTimeout(r, 1200));
const nav = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const PAGES = ["#/", "#/c/scytale/2", "#/c/cesar/1", "#/c/cesar/4", "#/c/cesar/5", "#/c/cesar/7", "#/c/enigma/1", "#/c/enigma/2", "#/c/masque/4", "#/c/navajo/1", "#/c/kerckhoffs/3", "#/c/hachage/8", "#/c/cesar/fin", "#/c/pqc/fin", "#/p/1", "#/p/10", "#/problemes", "#/atelier", "#/lexique", "#/profil"];
const mesure = () => {
  const pb = [], vis = e => e.getClientRects().length && e.getBoundingClientRect().height > 2, g = parseFloat(getComputedStyle(document.querySelector(".entete")).paddingLeft);
  for (const s of [".fil .retour", ".etape > h1", ".page > h1", ".pb-tete h1", ".route h2", ".ep-bloc summary", ".pied > span", ".prof-lire h1", ".prof #resultats > h2", ".prof-sauvegarde > h2"]) { const e = document.querySelector(s); if (e && vis(e) && Math.abs(e.getBoundingClientRect().left - g) > 2) pb.push(`${s} commence à ${Math.round(e.getBoundingClientRect().left)} px au lieu de ${Math.round(g)}`); }
  document.querySelectorAll("main p, main .prose li").forEach(e => { if (!vis(e) || e.closest("table, .sr, .pap")) return; const r = e.getBoundingClientRect(), t = e.innerText.trim(); if (t.length > 70 && r.width < 190) pb.push(`paragraphe écrasé (${Math.round(r.width)} px) : ${t.slice(0, 60)}`); });
  if (document.documentElement.scrollWidth > innerWidth) pb.push(`la page dépasse de ${document.documentElement.scrollWidth - innerWidth} px`);
  document.querySelectorAll("main .btn, main h1, main h2, main strong").forEach(e => { const r = e.getBoundingClientRect(); if (vis(e) && r.right > document.documentElement.clientWidth + 1 && !e.closest(".defile, .frise-defile, .chrono-defile")) pb.push(`sort de l'écran : ${e.textContent.trim().slice(0, 40)}`); });
  return pb;
};
let vues = 0, defauts = 0;
for (const w of [360, 390, 768, 901, 1024, 1160, 1280, 1440, 1920, 2560, 3440]) {
  const p = await (await nav.newContext({ viewport: { width: w, height: 1000 }, serviceWorkers: "block", reducedMotion: "reduce" })).newPage();
  const noter = async nom => { vues++; for (const m of await p.evaluate(mesure)) { defauts++; console.log(`${w} px, ${nom} : ${m.slice(0, 300)}`); } };
  p.on("pageerror", e => { defauts++; console.log(`${w} px : erreur JavaScript, ${e.message}`); });
  await p.route("**/pyodide/**", r => r.abort());      // la mise en page se contrôle sans charger Python
  await p.goto(url + "index.html"); await p.waitForTimeout(400); await noter("accueil, première visite");
  const n = await p.evaluate(() => [Serrure.total, PARCOURS.flatMap(x => x.chapitres).length]); if (n[0] !== n[1]) { defauts++; console.log(`la phrase de la serrure a ${n[0]} lettres pour ${n[1]} dossiers (PHRASE, js/cadenas.js)`); }
  await p.evaluate(() => { const f = S.faits; PARCOURS.flatMap(x => x.chapitres).slice(0, 7).forEach((c, n) => c.etapes.slice(0, n < 6 ? 99 : 6).forEach((e, i) => { f[idEtape(c, i)] = { e: i % 4 ? 3 : 2, j: "2020-01-01" }; })); Object.assign(S, { pseudo: "Léa M.", xp: 930, sauvPlusTard: 9999 }); sauver(); });
  for (const h of PAGES) { await p.goto("about:blank"); await p.goto(url + "index.html" + h); await p.waitForTimeout(200); await noter(h); }
  await p.goto(url + "prof.html"); await p.waitForTimeout(300); await noter("espace professeur"); await p.click("#exemple"); await p.waitForTimeout(300); await noter("espace professeur, toutes les classes");
  await p.click('[data-onglet="DEMO-A"]'); await p.click("#lien"); await p.waitForTimeout(200); await noter("espace professeur, une classe");
  await p.context().close();
}
await nav.close(); serveur.kill(); console.log(`${vues} vues contrôlées, ${defauts} défaut(s).`); process.exit(defauts ? 1 : 0);
