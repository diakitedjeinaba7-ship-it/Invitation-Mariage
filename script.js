/* =====================================================
   VOS TEXTES — modifiez uniquement cette partie
   ===================================================== */
const SITE = {
  prenoms: ["Djeinaba", "Ousmane"],
  initiales: "D&O",
  dateISO: "2027-01-01T15:00:00",          // jour J + heure (pour le compte à rebours)
  dateTexte: "Vendredi 1er janvier 2027",
  accueil: "Nous avons la joie de vous inviter à célébrer notre mariage.",

  histoire: [
    { titre: "Notre rencontre", quand: "Date à compléter",
      texte: "Racontez ici, en deux ou trois phrases, comment vos chemins se sont croisés." },
    { titre: "Le premier rendez-vous", quand: "Date à compléter",
      texte: "Un souvenir de ce premier moment à deux, ce qui vous a marqués." },
    { titre: "La demande en mariage", quand: "Date à compléter",
      texte: "Le jour où la question a été posée, et la réponse que vous connaissez." }
  ],

  // 4 à 6 photos : remplacez les fichiers dans le dossier « photos » (mêmes noms), ou ajoutez-en ici
  galerie: ["galerie-1.jpg", "galerie-2.jpg", "galerie-3.jpg", "galerie-4.jpg"],

  programme: [
    ["14h00", "Accueil des invités"],
    ["15h00", "Cérémonie"],
    ["16h30", "Séance photos"],
    ["18h00", "Repas"],
    ["21h00", "Remerciements"]
  ],

  lieu: { nom: "La Case", adresse: "La Case, La Casse, NKTT" },   // l'adresse sert aussi pour Google Maps

  tenue: {
    texte: "Nous vous invitons à porter des tenues élégantes dans les tons de la fête.",
    couleurs: [["Crème", "#F5ECDC"], ["Terracotta", "#B5573A"], ["Brun profond", "#3A2218"]]
  },

  rsvp: {
    lien: "https://forms.gle/VOTRE-LIEN-ICI",   // lien de votre formulaire (Google Forms, etc.)
    limite: "25 décembre 2026"
  },
  hashtag: "#DjeinabaEtOusmane"
};

/* =====================================================
   Ne touchez pas à ce qui suit (le fonctionnement du site)
   ===================================================== */
const $ = id => document.getElementById(id);
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const S = SITE;

// Remplissage des textes
$("cardNames").textContent = S.prenoms.join(" & ");
$("cardDate").textContent = S.dateTexte.toUpperCase();
$("sealTxt").textContent = S.initiales;
$("n1").textContent = S.prenoms[0];
$("n2").textContent = S.prenoms[1];
$("welcome").textContent = S.accueil;
$("dateTxt").textContent = S.dateTexte;
$("tl").innerHTML = S.histoire.map(e =>
  `<li class="rv"><h3>${e.titre}</h3><em>${e.quand}</em><p>${e.texte}</p></li>`).join("");
$("gal").innerHTML = S.galerie.map((src, i) =>
  `<figure class="rv"><img src="${src}" alt="Photo ${i + 1} des mariés" loading="lazy"></figure>`).join("");
$("prog").innerHTML = S.programme.map(p =>
  `<li class="rv"><b>${p[0]}</b><span>${p[1]}</span></li>`).join("");
$("adresse").innerHTML = `<strong>${S.lieu.nom}</strong>${S.lieu.adresse}`;
const q = encodeURIComponent(S.lieu.adresse);
$("map").src = `https://maps.google.com/maps?q=${q}&output=embed`;
$("itin").href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
$("tenueTxt").textContent = S.tenue.texte;
$("sw").innerHTML = S.tenue.couleurs.map(c =>
  `<div><i style="background:${c[1]}"></i>${c[0].toUpperCase()}</div>`).join("");
$("rsvpTxt").textContent = `Merci de répondre avant le ${S.rsvp.limite}.`;
$("rsvpBtn").href = S.rsvp.lien;
$("ini").textContent = S.prenoms[0][0] + " & " + S.prenoms[1][0];
$("tag").textContent = S.hashtag;

// Titres révélés mot par mot
document.querySelectorAll(".split").forEach(h => {
  h.innerHTML = h.textContent.trim().split(/\s+/)
    .map((m, i) => `<span class="w" style="--i:${i}">${m}</span>`).join(" ");
});

// Apparition au défilement
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .2, rootMargin: "0px 0px -6% 0px" });
document.querySelectorAll(".rv,.split").forEach(el => io.observe(el));

// Compte à rebours
const cible = new Date(S.dateISO).getTime();
function tick() {
  let d = Math.max(0, cible - Date.now());
  $("cd").textContent = Math.floor(d / 864e5);
  $("ch").textContent = Math.floor(d % 864e5 / 36e5);
  $("cm").textContent = Math.floor(d % 36e5 / 6e4);
}
tick(); setInterval(tick, 20000);

// Frise qui se dessine + effet de profondeur de la galerie
const tl = $("tl"), figs = [...document.querySelectorAll("#gal figure")];
let busy = false;
function onScroll() {
  busy = false;
  const h = innerHeight, r = tl.getBoundingClientRect();
  tl.style.setProperty("--p", calme ? 1 : Math.min(1, Math.max(0, (h * .75 - r.top) / r.height)));
  if (calme) return;
  figs.forEach(f => {
    const b = f.getBoundingClientRect();
    if (b.bottom < -50 || b.top > h + 50) return;
    const t = (b.top + b.height / 2 - h / 2) / h;
    f.firstElementChild.style.transform = `translate3d(0,${(t * -48).toFixed(1)}px,0)`;
  });
}
addEventListener("scroll", () => { if (!busy) { busy = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener("resize", onScroll);
onScroll();

// Ouverture de l'enveloppe
$("openBtn").addEventListener("click", () => {
  $("openBtn").classList.add("gone");
  $("env").classList.add("open");
  const t = calme ? [100, 400] : [2900, 4300];
  setTimeout(() => {
    $("intro").classList.add("done");
    document.body.classList.remove("lock");
    scrollTo(0, 0);
    document.body.classList.add("ready");
  }, t[0]);
  setTimeout(() => $("intro").remove(), t[1] + 1500);
});
