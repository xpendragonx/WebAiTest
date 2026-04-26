const demoBtn = document.getElementById('demoBtn');
const statusText = document.getElementById('statusText');

let clicked = 0;

demoBtn?.addEventListener('click', () => {
  clicked += 1;
  statusText.textContent = `Clicked ${clicked} ${clicked === 1 ? 'time' : 'times'}`;
});
