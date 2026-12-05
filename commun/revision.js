const element = id => document.getElementById(id);
const {banque, cours, cle} = JSON.parse(element('configuration-revision').textContent);

function melanger(valeurs) {
  const copie = [...valeurs];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

let etat;
try { etat = JSON.parse(sessionStorage.getItem(cle)); } catch {}
function sauvegarder() {
  try { sessionStorage.setItem(cle, JSON.stringify(etat)); } catch {}
}
function nouvelleSerie(notions = null) {
  const precedentes = new Map(etat?.dernieres ?? []);
  const serie = banque.filter(q => !notions || notions.has(q.notion)).map(q => {
    const variantes = q.variantes.map(variante => {
      if (!Array.isArray(variante)) {
        const {texte, bonne, choix, explication} = variante;
        return {texte, bonne, explication, distracteurs:choix.filter(choix => choix !== bonne)};
      }
      const [texte, bonne, ...suite] = variante;
      const explication = suite.pop();
      return {texte, bonne, explication, distracteurs:suite};
    });
    const signature = v => JSON.stringify([v.texte, v.bonne, v.distracteurs]);
    const nouvelles = variantes.filter(v => signature(v) !== precedentes.get(q.notion));
    const pool = nouvelles.length ? nouvelles : variantes;
    const variante = pool[Math.floor(Math.random() * pool.length)];
    const {texte, bonne, explication, distracteurs} = variante;
    const rappels = Object.fromEntries(distracteurs.map((choix, i) => [choix, q.rappels?.[i] ?? q.passages]));
    precedentes.set(q.notion, signature(variante));
    return {notion:q.notion, texte, bonne, explication, propositions:melanger([bonne, ...distracteurs]), rappels};
  });
  etat = {serie, choix:serie.map(() => null), valide:false, ciblee:Boolean(notions), dernieres:[...precedentes]};
  sauvegarder();
}
if (!etat?.serie?.length) nouvelleSerie();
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
    const definition = banque.find(item => item.notion === q.notion);
    const extrait = correct ? (definition.passages ?? definition.rappels[0])[0] : q.rappels[q.propositions[etat.choix[index]]][0];
    correction.append(message, lienCours(extrait));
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
      const index = serie.indexOf(q);
      const li = document.createElement('li');
      li.textContent = q.notion + ' · ';
      li.append(lienCours(q.rappels[q.propositions[etat.choix[index]]][0]));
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
