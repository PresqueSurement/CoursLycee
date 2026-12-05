
const element = id => document.getElementById(id);
const math = tex => '\\(' + tex + '\\)';
const cours = 'Chapitre%201%20-%20Second%20degr%C3%A9%20-%20cours.html';
const entier = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const signe = n => n < 0 ? ' - ' + Math.abs(n) : ' + ' + n;
const translation = n => n === 0 ? 'x' : 'x' + signe(-n);
const affine = n => n === 0 ? 'x' : '(' + translation(n) + ')';
const melanger = values => {
  const copie = [...values];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = entier(0, i);
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
};
// Les trois entrées par question suivent l’ordre des distracteurs avant mélange.
const passages = {
  sommet: ['prop:variations', 'ex:variations'],
  signesCanonique: ['prop:canonique', 'attention-15'],
  extremum: ['prop:variations', 'ex:variations'],
  discriminant: ['def:discriminant', 'ex:resolution', 'redaction-32'],
  nombreRacines: ['def:racine', 'th:resolution', 'ex:resolution'],
  facteur: ['def:racine', 'th:factorisation'],
  signe: ['prop:signefact', 'ex:inequation', 'redaction-50'],
  bornes: ['prop:signefact', 'methode-48', 'ex:inequation', 'redaction-50'],
  carre: ['th:resolution', 'ex:resolution'],
  ouverture: ['prop:variations', 'fig:paraboles'],
  axe: ['prop:variations', 'remarque-19', 'remarque-20', 'ex:variations'],
  racineDouble: ['th:resolution', 'th:factorisation'],
  ordonnee: ['def:poly', 'lire-ordonnee']
};
const parcours = {
  'Forme canonique': ['signesCanonique', 'sommet', 'sommet'],
  'Variations et extremum': ['extremum', 'extremum', 'extremum'],
  'Discriminant': ['discriminant', 'discriminant', 'discriminant'],
  'Racines et factorisation': ['facteur', 'facteur', 'facteur'],
  'Signe du second degré': ['bornes', 'signe', 'signe'],
  'Nombre de solutions': ['carre', 'carre', 'carre'],
  'Lien entre discriminant et parabole': ['ouverture', 'ouverture', 'nombreRacines'],
  'Axe de symétrie': ['signesCanonique', 'axe', 'axe'],
  'Racine double': ['signesCanonique', 'racineDouble', 'racineDouble'],
  'Ordonnée à l’origine': ['ordonnee', 'ordonnee', 'ordonnee']
};
function question(notion, ancre, texte, bonne, alternatives, explication) {
  const propositions = melanger([...new Set([bonne, ...alternatives])]);
  if (propositions.length !== 4) throw new Error('Choix incomplets pour ' + notion);
  const rappels = Object.fromEntries(alternatives.map((choix, i) => [choix, passages[parcours[notion][i]]]));
  return {notion, ancre, texte, bonne, propositions, explication, rappels};
}
function correctionMaximum(abscisse, valeur) {
  return 'Dans la forme canonique ' + math('a(x-\\alpha)^2+\\beta') + ', comme ' + math('a<0')
    + ', la fonction admet un maximum. Il est atteint en ' + math('x=\\alpha')
    + ' et vaut ' + math('\\beta') + '. Ici, il est atteint en ' + abscisse + ' et vaut ' + valeur + '.';
}
function creerSerie() {
  const a = entier(2, 5), h = entier(1, 4), k = entier(6, 9);
  const u = -entier(1, 5), v = entier(1, 5);
  const m = entier(1, 4), p = entier(1, 5);
  const b = 2 * p, c = p * p + m;
  return [
    question('Forme canonique', 'canonique',
      'Quelle est l’abscisse du sommet de la parabole de ' + math('f(x)=' + a + '(' + translation(h) + ')^2' + signe(k)) + ' ?',
      math(String(h)), [math(String(-h)), math(String(k)), math(String(k+a))],
      'La forme ' + math('a(x-\\alpha)^2+\\beta') + ' donne le sommet ' + math('S(\\alpha\\,;\\,\\beta)') + '. Ici, son abscisse est ' + math(String(h)) + '.'),
    question('Variations et extremum', 'variations',
      'Quel est le maximum sur ' + math('\\mathbb R') + ' de ' + math('f(x)=-' + a + '(' + translation(h) + ')^2' + signe(k)) + ' ?',
      math(String(k)), [math(String(h)), math(String(-a)), 'Il n’existe pas.'],
      correctionMaximum(math('x='+h), math(String(k)))),
    question('Discriminant', 'racines',
      'Quel est le discriminant de ' + math('x^2'+signe(b)+'x'+signe(c)) + ' ?',
      math(String(-4*m)), [math(String(4*m)), math(String(b*b === 4*m ? 0 : b*b)), math(String(b*b+4*c))],
      'On utilise ' + math('\\Delta=b^2-4ac') + ', ici ' + math(b+'^2-4\\times '+c+'='+(-4*m)) + '.'),
    question('Racines et factorisation', 'racines',
      'Quelles sont les racines de ' + math(affine(u)+affine(v)) + ' ?',
      math('\\{'+u+'\\,;\\,'+v+'\\}'),
      [math('\\{'+(u-1)+'\\,;\\,'+v+'\\}'),math('\\{'+u+'\\,;\\,'+(v+1)+'\\}'),math('\\{'+(u-1)+'\\,;\\,'+(v+1)+'\\}')],
      'Le produit est nul lorsqu’un de ses facteurs est nul. Résous ' + math(translation(u)+'=0') + ' ou ' + math(translation(v)+'=0') + '.'),
    question('Signe du second degré', 'signe',
      'Sur quel ensemble ' + math(affine(u)+affine(v)+' < 0') + ' ?',
      math(']'+u+'\\,;\\,'+v+'['),
      [math('['+u+'\\,;\\,'+v+']'),math(']-\\infty\\,;\\,'+u+'[\\,\\cup\\,]'+v+'\\,;\\,+\\infty['),math('\\mathbb R')],
      'Entre les racines, les deux facteurs sont de signes opposés. Les bornes sont exclues parce que l’inégalité est stricte.'),
    question('Nombre de solutions', 'racines',
      'Combien de solutions réelles a ' + math('(x'+signe(p)+')^2='+(-m)) + ' ?',
      'Aucune', ['Une', 'Deux', 'Une infinité'],
      'Un carré réel est toujours positif ou nul et le membre de droite est strictement négatif.'),
    question('Lien entre discriminant et parabole', 'racines',
      'Un élève affirme : « ' + math('\\Delta='+(4*m)) + ', donc la parabole s’ouvre vers le haut. » Que faut-il corriger ?',
      'L’ouverture dépend du signe du coefficient de ' + math('x^2') + '.',
      ['L’ouverture dépend du signe de l’ordonnée à l’origine.','Un discriminant positif impose une parabole orientée vers le bas.','Le discriminant positif signifie qu’il y a une seule racine.'],
      'Le discriminant renseigne sur les racines. Le coefficient de ' + math('x^2') + ' détermine l’ouverture de la parabole.'),
    question('Axe de symétrie', 'variations',
      'Quelle droite est l’axe de symétrie de la parabole de ' + math('f(x)=' + a + affine(-h) + '^2' + signe(k)) + ' ?',
      math('x='+(-h)), [math('x='+h),math('y='+k),math('x='+k)],
      'Le sommet a pour abscisse ' + math(String(-h)) + '. L’axe de symétrie est la droite verticale qui passe par ce sommet.'),
    question('Racine double', 'racines',
      'Quelle est la racine double de ' + math('x^2'+signe(b)+'x'+signe(p*p)) + ' ?',
      math(String(-p)), [math(String(p)),math(String(-2*p)),math('0')],
      'On reconnaît le développement de ' + math('(x+'+p+')^2') + '. Il s’annule uniquement pour ' + math('x='+(-p)) + '.'),
    question('Ordonnée à l’origine', 'canonique',
      'Quelle est l’ordonnée à l’origine de la parabole d’équation ' + math('y='+a+'x^2'+signe(-h)+'x'+signe(k)) + ' ?',
      math(String(k)), [math(String(a)),math(String(-h)),math(String(k+a))],
      'La courbe coupe l’axe des ordonnées en ' + math('x=0') + '. Il suffit de calculer ' + math('f(0)='+k) + '.')
  ];
}

let etat;
const cle = 'courslycee-second-degre-revision-v3';
try { etat = JSON.parse(sessionStorage.getItem(cle)); } catch {}
function sauvegarder() {
  try { sessionStorage.setItem(cle, JSON.stringify(etat)); } catch {}
}
function nouvelleSerie(notions = null) {
  const precedentes = new Map(etat?.serie.map(q => [q.notion,q.texte]) ?? []);
  const serie = creerSerie()
    .filter(q => !notions || notions.has(q.notion))
    .map(q => {
      while (q.texte === precedentes.get(q.notion)) {
        const notion = q.notion;
        q = creerSerie().find(candidate => candidate.notion === notion);
      }
      return q;
    });
  etat = {serie, choix:serie.map(() => null), valide:false, ciblee:Boolean(notions)};
  sauvegarder();
}
if (!etat?.serie?.length) nouvelleSerie();
for (const q of etat.serie) {
  // Mettre également à jour la correction des séries déjà ouvertes.
  if (q.notion !== 'Variations et extremum' || !q.explication.startsWith('Le carré est positif')) continue;
  const abscisse = q.explication.match(/\\\(x=\d+\\\)/)?.[0];
  if (abscisse) q.explication = correctionMaximum(abscisse, q.bonne);
}

function lienCours(ancre) {
  const lien = document.createElement('a');
  lien.href = cours + '#' + ancre;
  lien.target = '_blank';
  lien.rel = 'noopener';
  lien.textContent = 'Revoir ce passage du cours';
  return lien;
}
function champQuestion(q, index) {
  const bloc = document.createElement('article');
  bloc.className = 'panneau question';
  const fieldset = document.createElement('fieldset');
  fieldset.disabled = etat.valide;
  const legende = document.createElement('legend');
  legende.className = 'question-titre';
  legende.textContent = (index + 1) + '. ' + q.texte;
  fieldset.append(legende);
  q.propositions.forEach((proposition, position) => {
    const label = document.createElement('label');
    label.className = 'option';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'question-' + index;
    input.value = String(position);
    input.required = true;
    input.checked = etat.choix[index] === position;
    input.addEventListener('change', () => {
      etat.choix[index] = position;
      sauvegarder();
    });
    const texte = document.createElement('span');
    texte.textContent = proposition;
    label.append(input, texte);
    fieldset.append(label);
  });
  bloc.append(fieldset);
  if (etat.valide) {
    const correct = q.propositions[etat.choix[index]] === q.bonne;
    const correction = document.createElement('div');
    correction.className = correct ? 'retour' : 'retour incorrect';
    const message = document.createElement('p');
    message.textContent = (correct ? 'Bonne réponse. ' : 'Réponse attendue : ' + q.bonne + '. ') + q.explication;
    correction.append(message, lienCours(q.ancre));
    bloc.append(correction);
  }
  return bloc;
}
function erreurs() {
  return etat.serie.filter((q, index) => q.propositions[etat.choix[index]] !== q.bonne);
}
let rendu = Promise.resolve();
function afficher() {
  const {serie, valide, ciblee} = etat;
  const total = serie.length;
  const nombre = total + (total === 1 ? ' question' : ' questions');
  element('consigne').textContent = (ciblee ? 'Série ciblée · ' : 'Série complète · ') + nombre
    + (valide ? '. Les corrections figurent sous les questions.' : '. Choisis une réponse par question, puis valide la série.');
  element('validation').hidden = valide;
  const questions = element('questions');
  MathJax.typesetClear([questions]);
  questions.replaceChildren(...serie.map(champQuestion));
  rendu = rendu.catch(console.error).then(() => MathJax.startup.promise).then(() => MathJax.typesetPromise([questions]));
  element('bilan').hidden = !valide;
  if (valide) {
    const incorrectes = erreurs();
    const points = total - incorrectes.length;
    element('score').textContent = points + (points === 1 ? ' bonne réponse' : ' bonnes réponses') + ' sur ' + total + '.';
    element('notions').replaceChildren(...incorrectes.map(q => {
      const li = document.createElement('li');
      li.textContent = q.notion + ' · ';
      li.append(lienCours(q.ancre));
      return li;
    }));
    element('rejouer').hidden = !incorrectes.length;
    const coursCible = element('cours-cible');
    const extraits = new Set(incorrectes.flatMap(q => {
      const index = serie.indexOf(q);
      return q.rappels[q.propositions[etat.choix[index]]];
    }));
    element('proposition-cours').hidden = !extraits.size;
    coursCible.href = 'cours-de-revision.html?' + new URLSearchParams({extraits:[...extraits].join(',')});
  }
}
function recommencer(notions = null) {
  nouvelleSerie(notions);
  afficher();
  const titre = document.querySelector('.barre h2');
  titre.focus();
  titre.scrollIntoView({block:'start'});
}
element('questionnaire').addEventListener('submit', event => {
  event.preventDefault();
  if (etat.valide || etat.choix.includes(null)) return;
  etat.valide = true;
  sauvegarder();
  afficher();
  element('bilan').querySelector('h2').focus();
});
element('nouvelle').addEventListener('click', () => recommencer());
element('nouvelle-bilan').addEventListener('click', () => recommencer());
element('rejouer').addEventListener('click', () => recommencer(new Set(erreurs().map(q => q.notion))));
afficher();
