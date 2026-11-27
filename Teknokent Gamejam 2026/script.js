const brandLogo = document.querySelector('.brand-logo');

if (brandLogo) {
  brandLogo.addEventListener('error', () => {
    brandLogo.hidden = true;
    const fallback = document.querySelector('.brand-fallback');
    if (fallback) fallback.style.display = 'flex';
  }, { once: true });
}

const gameField = document.querySelector('.game-pieces');
const gamePlayButton = document.querySelector('[data-game-play]');
const scoreOutput = document.querySelector('[data-game-score]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (gameField) {
  const gamePieces = Array.from(gameField.querySelectorAll('.game-piece'));
  let score = 0;
  let roundInProgress = false;
  let firstRoundTimer;
  let gameLoop;

  function playRound() {
    if (reducedMotion.matches || roundInProgress) return;
    roundInProgress = true;

    const width = gameField.clientWidth;
    const height = gameField.clientHeight;
    const spreadX = Math.min(width * 0.25, 112);
    const spreadY = Math.min(height * 0.24, 88);

    gamePieces.forEach((piece, index) => {
      const angle = (index / gamePieces.length) * Math.PI * 2 + Math.random() * 0.46;
      const distanceX = spreadX * (0.62 + Math.random() * 0.38);
      const distanceY = spreadY * (0.62 + Math.random() * 0.38);
      piece.style.setProperty('--scatter-x', `${Math.round(Math.cos(angle) * distanceX)}px`);
      piece.style.setProperty('--scatter-y', `${Math.round(Math.sin(angle) * distanceY)}px`);
      piece.style.setProperty('--twist', `${Math.round((Math.random() - 0.5) * 110)}deg`);
    });

    gameField.classList.add('is-scattering');
    window.setTimeout(() => {
      gameField.classList.remove('is-scattering');
      score += 10;
      if (scoreOutput) scoreOutput.textContent = String(score).padStart(3, '0');
      window.setTimeout(() => { roundInProgress = false; }, 900);
    }, 1050);
  }

  function startGameLoop() {
    window.clearTimeout(firstRoundTimer);
    window.clearInterval(gameLoop);
    if (reducedMotion.matches) return;
    firstRoundTimer = window.setTimeout(() => {
      playRound();
      gameLoop = window.setInterval(playRound, 3900);
    }, 850);
  }

  if (gamePlayButton) gamePlayButton.addEventListener('click', playRound);
  reducedMotion.addEventListener('change', startGameLoop);
  startGameLoop();
}

const faqButtons = Array.from(document.querySelectorAll('.faq-question'));

faqButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';

    faqButtons.forEach((otherButton) => {
      const answer = document.getElementById(otherButton.getAttribute('aria-controls'));
      const open = otherButton === button ? !isOpen : false;
      otherButton.setAttribute('aria-expanded', String(open));
      otherButton.querySelector('.faq-toggle').textContent = open ? '−' : '+';
      if (answer) answer.hidden = !open;
    });
  });
});
