const playerForm = document.getElementById('playerForm');
const scoreForm = document.getElementById('scoreForm');
const playerInputs = document.querySelectorAll('#playerInputs input');
const scoreInputsContainer = document.getElementById('scoreInputs');
const scoreBody = document.getElementById('scoreBody');
const headerRow = document.getElementById('headerRow');
const statsSummary = document.getElementById('statsSummary');
const totalsFooter = document.getElementById('totalsFooter');

let players = [];
let scores = [];

playerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  players = Array.from(playerInputs)
    .map(input => input.value.trim())
    .filter(name => name !== '');

  if (players.length < 2 || players.length > 5) {
    alert('Please enter between 2 and 5 player names.');
    return;
  }

  setupScoreInputs();
  setupTableHeader();
  document.getElementById('playerSetup').style.display = 'none';
  document.getElementById('gameSection').style.display = 'block';
});

function setupScoreInputs() {
  scoreInputsContainer.innerHTML = '';
  players.forEach((player, i) => {
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = `${player}'s score`;
    input.required = true;
    input.dataset.index = i;
    scoreInputsContainer.appendChild(input);
  });
}

function setupTableHeader() {
  players.forEach(player => {
    const th = document.createElement('th');
    th.textContent = player;
    headerRow.appendChild(th);
  });
}

scoreForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const inputs = scoreInputsContainer.querySelectorAll('input');
  const gameScores = Array.from(inputs).map(input => parseInt(input.value) || 0);
  scores.push(gameScores);

  updateTable();
  updateStats();
  scoreForm.reset();
});

function updateTable() {
  scoreBody.innerHTML = ''; // Clear and rebuild

  for (let i = 0; i < scores.length; i++) {
    const row = document.createElement('tr');
    row.innerHTML = `<td>Game ${i + 1}</td>`;
    scores[i].forEach(score => {
      const td = document.createElement('td');
      td.textContent = score;
      row.appendChild(td);
    });
    scoreBody.appendChild(row);

    // Insert cumulative total row after every 5 games
    if ((i + 1) % 5 === 0) {
      const totalRow = document.createElement('tr');
      totalRow.innerHTML = `<td><strong>Total after ${i + 1}</strong></td>`;
      players.forEach((_, pIndex) => {
        const total = scores
          .slice(0, i + 1) // cumulative from Game 1 to current
          .reduce((sum, game) => sum + game[pIndex], 0);
        const td = document.createElement('td');
        td.innerHTML = `<strong>${total}</strong>`;
        totalRow.appendChild(td);
      });
      scoreBody.appendChild(totalRow);
    }
  }
}

function updateStats() {
  const highestScores = players.map((_, i) =>
    Math.max(...scores.map(game => game[i]))
  );

  const zeroCounts = players.map((_, i) =>
    scores.filter(game => game[i] === 0).length
  );

  const totalScores = players.map((_, i) =>
    scores.reduce((sum, game) => sum + game[i], 0)
  );

  const bestIndex = totalScores.indexOf(Math.max(...totalScores));

  statsSummary.innerHTML = `
    <h3>Player Stats</h3>
    <ul>
      ${players.map((player, i) => `
        <li class="${i === bestIndex ? 'best-player' : ''}">
          ${player}: Highest Score = ${highestScores[i]}, Zeros = ${zeroCounts[i]}
        </li>
      `).join('')}
    </ul>
  `;
}