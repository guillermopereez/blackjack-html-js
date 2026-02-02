// Selección de elementos
const playerCardsDiv = document.getElementById('player-cards');
const dealerCardsDiv = document.getElementById('dealer-cards');
const playerScoreSpan = document.getElementById('player-score');
const dealerScoreSpan = document.getElementById('dealer-score');
const messageH2 = document.getElementById('message');

const hitButton = document.getElementById('hit');
const standButton = document.getElementById('stand');
const restartButton = document.getElementById('restart');

// Baraja básica
const suits = ['♠', '♥', '♦', '♣'];
const values = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];

let deck = [];
let playerHand = [];
let dealerHand = [];
let gameOver = false;

// Función para crear la baraja
function createDeck() {
  deck = [];
  for (let suit of suits) {
    for (let value of values) {
      deck.push({value, suit});
    }
  }
}

// Mezclar baraja
function shuffleDeck() {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
}

// Tomar carta
function drawCard() {
  return deck.pop();
}

// Calcular puntaje
function calculateScore(hand) {
  let score = 0;
  let aces = 0;

  for (let card of hand) {
    if (card.value === 'A') {
      score += 11;
      aces++;
    } else if (['K','Q','J'].includes(card.value)) {
      score += 10;
    } else {
      score += parseInt(card.value);
    }
  }

  // Ajustar ases si el puntaje supera 21
  while (score > 21 && aces > 0) {
    score -= 10;
    aces--;
  }

  return score;
}

// Mostrar cartas en pantalla
function displayHands() {
  playerCardsDiv.innerHTML = '';
  dealerCardsDiv.innerHTML = '';

  playerHand.forEach(card => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card';
    cardDiv.textContent = card.value + card.suit;
    playerCardsDiv.appendChild(cardDiv);
  });

  dealerHand.forEach(card => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'card';
    cardDiv.textContent = card.value + card.suit;
    dealerCardsDiv.appendChild(cardDiv);
  });

  playerScoreSpan.textContent = calculateScore(playerHand);
  dealerScoreSpan.textContent = calculateScore(dealerHand);
}

// Comprobar ganador
function checkWinner() {
  const playerScore = calculateScore(playerHand);
  const dealerScore = calculateScore(dealerHand);

  if (playerScore > 21) {
    messageH2.textContent = '¡Te pasaste! Crupier gana.';
    gameOver = true;
  } else if (dealerScore > 21) {
    messageH2.textContent = '¡Crupier se pasó! Tú ganas.';
    gameOver = true;
  } else if (gameOver) {
    if (playerScore > dealerScore) {
      messageH2.textContent = '¡Ganaste!';
    } else if (playerScore < dealerScore) {
      messageH2.textContent = 'Crupier gana.';
    } else {
      messageH2.textContent = 'Empate.';
    }
  }
}

// Turno del dealer
function dealerTurn() {
  while (calculateScore(dealerHand) < 17) {
    dealerHand.push(drawCard());
  }
  gameOver = true;
  displayHands();
  checkWinner();
}

// Eventos de botones
hitButton.addEventListener('click', () => {
  if (!gameOver) {
    playerHand.push(drawCard());
    displayHands();
    checkWinner();
  }
});

standButton.addEventListener('click', () => {
  if (!gameOver) {
    dealerTurn();
  }
});

restartButton.addEventListener('click', () => {
  gameOver = false;
  messageH2.textContent = '';
  createDeck();
  shuffleDeck();
  playerHand = [drawCard(), drawCard()];
  dealerHand = [drawCard(), drawCard()];
  displayHands();
});

// Iniciar juego
createDeck();
shuffleDeck();
playerHand = [drawCard(), drawCard()];
dealerHand = [drawCard(), drawCard()];
displayHands();
