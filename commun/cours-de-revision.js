const cours = document.querySelector('#cours-complet').getAttribute('href');
const sortie = document.querySelector('#extraits-cours');
const synthese = document.querySelector('#synthese');
const selection = new Set((new URLSearchParams(location.search).get('extraits') ?? '').split(','));
const extraits = [...document.querySelectorAll('template[data-extrait]')].filter(template => selection.has(template.dataset.extrait));

async function lireCours() {
  if (location.protocol === 'file:' || !extraits.length) return null;
  try {
    const reponse = await fetch(cours);
    if (!reponse.ok) return null;
    return new DOMParser().parseFromString(await reponse.text(), 'text/html');
  } catch {
    return null;
  }
}
function passageActuel(documentCours, id) {
  if (!documentCours) return null;
  const element = documentCours.getElementById(id);
  return (id.startsWith('fig:') ? element?.closest('figure') : element)?.cloneNode(true) ?? null;
}
async function afficherCours() {
  if (!extraits.length) {
    synthese.textContent = 'Valide une série dans le QCM pour ouvrir le cours de révision correspondant.';
    return;
  }
  const documentCours = await lireCours();
  for (const extrait of extraits) {
    const bloc = passageActuel(documentCours, extrait.dataset.extrait) ?? extrait.content.cloneNode(true);
    bloc.querySelectorAll('.entrainement-cours').forEach(element => element.remove());
    sortie.append(bloc);
  }
  const ancres = new Set([...sortie.querySelectorAll('[id]')].map(element => element.id));
  for (const lien of sortie.querySelectorAll('a[href^="#"]')) {
    if (!ancres.has(decodeURIComponent(lien.hash.slice(1)))) lien.href = cours + lien.hash;
  }
  synthese.textContent = 'Passages du cours sélectionnés d’après tes réponses au QCM.';
  await MathJax.startup.promise;
  await MathJax.typesetPromise([sortie]);
}
addEventListener('DOMContentLoaded', afficherCours);
