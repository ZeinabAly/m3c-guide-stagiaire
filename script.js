/* INDEX RECHERCHE */
const IDX = [
  {id:'s1',tag:'01 · Réception',title:'Réception et préparation des fichiers sources',kw:'réception fichiers sources pdf tuteur panneaux organisation préparation dossiers',exc:'Organiser les PDFs reçus du tuteur, les séparer si besoin, créer une arborescence de dossiers.'},
  {id:'s2',tag:'02 · PDF→JPEG',title:'Convertir les PDFs en JPEG',kw:'pdf jpeg conversion script python ilovepdf panneau lourd poppler pdf2image',exc:'Script Python ou ilovepdf pour convertir des PDFs (même lourds) en images JPEG.'},
  {id:'s3',tag:'03 · Wireframe',title:'Concevoir la structure HTML & le wireframe',kw:'wireframe maquette structure html css données fictives architecture visuelle conception claude',exc:'Créer une maquette fonctionnelle avec des données fictives pour valider l\'architecture avant le vrai contenu.'},
  {id:'s4',tag:'04 · Contenu',title:'Extraire et préparer le contenu',kw:'métadonnées contenu textes résumés panneaux claude extraction titre mots-clés traduction fichier référence word',exc:'Uploader les JPEG dans Claude pour extraire automatiquement les infos, résumés et traductions.'},
  {id:'s5',tag:'05 · Bannière',title:'Concevoir la bannière graphique',kw:'bannière graphique powerpoint images infographie montage export jpeg qualité ia amélioration upscaling',exc:'Monter la bannière dans PowerPoint, exporter en JPEG. Améliorer la qualité des images si besoin.'},
  {id:'s6',tag:'06 · Intégration locale',title:'Développement et intégration locale',kw:'vscode local développement intégration html css javascript bannière textes mise en forme test validation emmet',exc:'Construire la page complète en local sous VS Code avec les vraies données, tester avant de mettre en ligne.'},
  {id:'s7',tag:'07 · Partitionnement',title:'Partitionner le code pour le CMS',kw:'partitionnement code blocs style div cms découpage maintenance séparation sections',exc:'Découper le code HTML/CSS local en blocs distincts pour l\'insertion dans Omeka.'},
  {id:'s8',tag:'08 · CMS Omeka',title:'Intégrer dans le CMS Omeka',kw:'omeka cms intégration blocs html fichier pannelum json hotspot sommaire équipe source lightbox vignette métadonnées pitch yaw',exc:'Créer la page dans Omeka, insérer les blocs, configurer le JSON Pannellum et ajuster les hotspots.'},
  {id:'s9',tag:'09 · Qualité',title:'Contrôle qualité de la page française',kw:'contrôle qualité vérification relecture cohérence interactions rendu visuel test mobile responsive',exc:'Vérifier contenu, interactions et rendu visuel avant de passer aux traductions.'},
  {id:'s10',tag:'10 · Référencement',title:'Référencer l\'exposition',kw:'référencement exposition liste navigation catalogue expositions virtuelles m3c vignette',exc:'Ajouter la page à la liste des expositions virtuelles et configurer la vignette.'},
  {id:'s11',tag:'11 · Pages traduction',title:'Créer les pages de traduction',kw:'traduction pages création cms langue sites liens croisés corse italien anglais espagnol url titre omeka',exc:'Créer une page vide par langue dans Omeka et lier toutes les versions entre elles.'},
  {id:'s12',tag:'12 · Mise en ligne',title:'Traduction et mise en ligne multilingues',kw:'publication mise en ligne traduction html coller langues navigation vignette omeka multilingue corse',exc:'Copier les blocs FR, remplacer les textes par langue, ajouter à la navigation de chaque site.'},
  {id:'s13',tag:'13 · Validation',title:'Validation par le tuteur',kw:'validation tuteur retour corrections ajustements mission suivante qualité finale présentation',exc:'Présenter les 5 pages au tuteur, appliquer les corrections, obtenir la validation avant la prochaine mission.'},
  {id:'ctb',tag:'Contributions',title:'Mur des stagiaires',kw:'contributions astuces galères conseils laisser trace stagiaires',exc:'Partage ton expérience pour les prochains stagiaires.'},
];

const sbin = document.getElementById('sb-in');
const srbox = document.getElementById('sr');
const sbcl = document.getElementById('sb-cl');

sbin.addEventListener('input', () => {
  const q = sbin.value.trim().toLowerCase();
  sbcl.style.display = q ? 'block' : 'none';
  if (!q) { srbox.style.display = 'none'; return; }
  const hits = IDX.filter(x => x.title.toLowerCase().includes(q) || x.kw.includes(q) || x.exc.toLowerCase().includes(q));
  srbox.innerHTML = hits.length
    ? hits.map(m => `<div class="sr-item" onclick="goTo('${m.id}');clrSearch()"><div class="sr-tag">${m.tag}</div><div class="sr-title">${m.title}</div><div class="sr-exc">${m.exc}</div></div>`).join('')
    : `<div class="sr-empty">Aucun résultat pour "${sbin.value}"</div>`;
  srbox.style.display = 'block';
});

document.addEventListener('click', e => {
  if (!e.target.closest('.sb') && !e.target.closest('.sr')) srbox.style.display = 'none';
});

function clrSearch() { sbin.value = ''; sbcl.style.display = 'none'; srbox.style.display = 'none'; }

/* NAV */
function goTo(id) { 
  const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior:'smooth', block:'start' }); 
}

/* PROGRESS BAR */
function updProg() {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('prog').style.width = pct + '%';
}

/* SIDE NAV */
const SECS = ['hero','s1','s2','s3','s4','s5','s6','s7','s8','s9','s10','s11','s12','s13','ctb'];
const dots = document.querySelectorAll('.sd');
function updNav() {
  const mid = window.innerHeight / 2;
  let cur = 'hero';
  SECS.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= mid) cur = id; });
  dots.forEach(d => d.classList.toggle('on', d.dataset.t === cur));
}
dots.forEach(d => d.addEventListener('click', () => goTo(d.dataset.t)));

/* QUICK TAGS */
function updTags() { document.getElementById('qtags').classList.toggle('on', window.scrollY > 400); }

/* REVEAL */
const rvs = document.querySelectorAll('.rv');
const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); } }), { threshold:.1 });
rvs.forEach(r => obs.observe(r));

/* TICK STEPS */
let tot = 0, chk = 0;
function recount() { tot = document.querySelectorAll('.si-item').length; chk = document.querySelectorAll('.si-item.done').length; }
function tick(el) {
  el.classList.toggle('done');
  recount();
  const pc = document.getElementById('pc');
  document.getElementById('pcf').style.width = (tot > 0 ? chk/tot*100 : 0) + '%';
  document.getElementById('pct').textContent = chk + ' / ' + tot;
  pc.classList.toggle('on', chk > 0);
}

/* COPY CODE */
function cpCode(btn) {
  const pre = btn.closest('.cb').querySelector('pre');
  navigator.clipboard.writeText(pre ? pre.innerText : '').then(() => {
    btn.textContent = 'Copié !';
    setTimeout(() => btn.textContent = 'Copier', 2000);
  });
}

