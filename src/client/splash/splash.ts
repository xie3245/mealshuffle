import { navigateTo, context, requestExpandedMode } from '@devvit/web/client';

const gameLink = document.getElementById('game-link') as HTMLDivElement;
const startButton = document.getElementById('start-button') as HTMLButtonElement;

startButton.addEventListener('click', (e) => {
  requestExpandedMode(e, 'game');
});

gameLink.addEventListener('click', () => {
  navigateTo('https://www.reddit.com/r/mealshuffle');
});

const titleElement = document.getElementById('title') as HTMLHeadingElement;

function init() {
  titleElement.textContent = `Hey ${context.username ?? 'user'}`;
}

init();
