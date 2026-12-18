/**
 * Jogo Pedra, Papel e Tesoura
 * Primeiro projeto no OpenClaw Playground
 */

const choiceBtns = document.querySelectorAll('.choice-btn');
const resultDisplay = document.querySelector('.result');
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');

let playerScore = 0;
let computerScore = 0;

// Mapeamento de vitórias: o que cada escolha vence
const beats = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper'
};

// Mapeamento de rótulos em português
const choiceLabels = {
  rock: 'Pedra',
  paper: 'Papel',
  scissors: 'Tesoura'
};

// Mapeamento de emojis
const choiceEmojis = {
  rock: '🪨',
  paper: '📄',
  scissors: '✂️'
};

choiceBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const playerChoice = btn.dataset.choice;
    playRound(playerChoice);
  });
});

function playRound(playerChoice) {
  const computerChoice = getComputerChoice();
  const result = determineWinner(playerChoice, computerChoice);
  
  // Atualizar pontuação
  if (result === 'player') {
    playerScore++;
    playerScoreEl.textContent = playerScore;
  } else if (result === 'computer') {
    computerScore++;
    computerScoreEl.textContent = computerScore;
  }
  
  // Exibir resultado
  displayResult(playerChoice, computerChoice, result);
  
  // Efeito visual
  btns.forEach(btn => btn.classList.remove('popped'));
  const clickedBtn = event.target.closest('.choice-btn');
  if (clickedBtn) {
    clickedBtn.classList.add('popped');
  }
}

function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  const randomIdx = Math.floor(Math.random() * choices.length);
  return choices[randomIdx];
}

function determineWinner(player, computer) {
  if (player === computer) {
    return 'draw';
  }
  if (beats[player] === computer) {
    return 'player';
  }
  return 'computer';
}

function displayResult(playerChoice, computerChoice, result) {
  const playerEmoji = choiceEmojis[playerChoice];
  const computerEmoji = choiceEmojis[computerChoice];
  
  if (result === 'draw') {
    resultDisplay.textContent = `Empate! Você escolheu ${playerEmoji} e a máquina escolheu ${computerEmoji}.`;
    resultDisplay.style.color = '#f0a500';
  } else if (result === 'player') {
    resultDisplay.textContent = `Você venceu! ${playerEmoji} vence ${computerEmoji}`;
    resultDisplay.style.color = '#00ff88';
  } else {
    resultDisplay.textContent = `Você perdeu! ${computerEmoji} vence ${playerEmoji}`;
    resultDisplay.style.color = '#ff5252';
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  resultDisplay.textContent = 'Faça sua escolha para começar!';
  resultDisplay.style.color = var(--muted);
});