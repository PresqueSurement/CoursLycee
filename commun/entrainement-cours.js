
document.querySelectorAll('.entrainement-formulaire').forEach(formulaire => {
  const champs = [...formulaire.querySelectorAll('fieldset')];
  const score = formulaire.querySelector('.entrainement-score');

  formulaire.addEventListener('submit', event => {
    event.preventDefault();
    let points = 0;
    for (const champ of champs) {
      const choix = champ.querySelector('input:checked');
      const bonne = champ.querySelector('input[value="' + champ.dataset.reponse + '"]');
      const correct = choix === bonne;
      const correction = champ.querySelector('.entrainement-correction');
      champ.querySelector('.entrainement-verdict').textContent = correct ? 'Bonne réponse.' : 'À revoir.';
      correction.hidden = false;
      correction.classList.toggle('reponse-incorrecte', !correct);
      bonne.closest('label').classList.add('choix-correct');
      if (!correct) choix.closest('label').classList.add('choix-incorrect');
      points += Number(correct);
    }
    score.textContent = points + ' sur ' + champs.length + '. Corrections affichées sous les questions.';
  });

  function effacerCorrection() {
    score.textContent = '';
    for (const champ of champs) {
      const correction = champ.querySelector('.entrainement-correction');
      correction.hidden = true;
      correction.classList.remove('reponse-incorrecte');
      for (const choix of champ.querySelectorAll('label')) choix.classList.remove('choix-correct', 'choix-incorrect');
    }
  }

  formulaire.addEventListener('change', () => {
    if (score.textContent) effacerCorrection();
  });
  formulaire.addEventListener('reset', effacerCorrection);
});
