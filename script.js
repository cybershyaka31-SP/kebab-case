// Carousel Functionality
let currentImageIndex = 0;
const carouselImages = document.querySelectorAll('.carousel-img');
const totalImages = carouselImages.length;

// Show the first image on load
function showImage(index) {
  // Remove active class from all images
  carouselImages.forEach(img => img.classList.remove('active'));
  
  // Add active class to current image
  carouselImages[index].classList.add('active');
  
  // Update counter
  document.getElementById('current').textContent = index + 1;
}

// Next image function
function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % totalImages;
  showImage(currentImageIndex);
}

// Previous image function
function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages;
  showImage(currentImageIndex);
}

// Auto-rotate carousel every 5 seconds
setInterval(nextImage, 5000);

// Initialize carousel
showImage(0);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Feedback Form Handler
function handleSubmit(event) {
  event.preventDefault();
  
  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  
  // Validate form
  if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
    showFormMessage('Please fill in all fields!', 'error');
    return;
  }
  
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showFormMessage('Please enter a valid email address!', 'error');
    return;
  }
  
  // Simulate sending email (in real world, this would send to a server)
  console.log('Form submitted:', { name, email, message });
  
  // Show success message
  showFormMessage('✅ Thank you! Your feedback has been sent successfully!', 'success');
  
  // Reset form
  document.querySelector('.feedback-form').reset();
  
  // Clear message after 3 seconds
  setTimeout(() => {
    document.getElementById('form-message').textContent = '';
  }, 3000);
}

// Show form message
function showFormMessage(message, type) {
  const messageElement = document.getElementById('form-message');
  messageElement.textContent = message;
  messageElement.style.color = type === 'success' ? '#28a745' : '#dc3545';
}

// Add scroll animation for sections
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(20px)';
  section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(section);
});

// Smooth scroll to top button (optional enhancement)
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 100) {
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }
});


// ===== MEMORY GAME CODE =====

const emojis = ['🎮', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🎬'];
let cards = [];
let flipped = [];
let matched = [];
let moves = 0;
let matchCount = 0;
let gameStarted = false;
let timerInterval = null;
let seconds = 0;

// Initialize game
function initGame(cardCount = 8) {
  // Reset variables
  cards = [];
  flipped = [];
  matched = [];
  moves = 0;
  matchCount = 0;
  seconds = 0;
  gameStarted = true;
  
  // Clear timer
  if (timerInterval) clearInterval(timerInterval);
  
  // Create card pairs
  const pairsNeeded = cardCount / 2;
  for (let i = 0; i < pairsNeeded; i++) {
    cards.push(emojis[i]);
    cards.push(emojis[i]);
  }
  
  // Shuffle cards
  cards = cards.sort(() => Math.random() - 0.5);
  
  // Render game board
  renderGame();
  
  // Start timer
  startTimer();
  
  // Clear message
  document.getElementById('gameMessage').textContent = '';
}

// Render game board
function renderGame() {
  const gameBoard = document.getElementById('memoryGame');
  gameBoard.innerHTML = '';
  gameBoard.style.gridTemplateColumns = `repeat(${Math.sqrt(cards.length)}, 1fr)`;
  
  cards.forEach((emoji, index) => {
    const card = document.createElement('button');
    card.className = 'memory-card';
    card.textContent = '?';
    card.onclick = () => flipCard(index, card);
    gameBoard.appendChild(card);
  });
}

// Flip card
function flipCard(index, cardElement) {
  // Prevent flipping if already matched or already flipped
  if (matched.includes(index) || flipped.includes(index)) return;
  
  // Prevent more than 2 cards flipped
  if (flipped.length >= 2) return;
  
  // Flip card
  flipped.push(index);
  cardElement.textContent = cards[index];
  cardElement.classList.add('flipped');
  
  // Check if we have 2 flipped cards
  if (flipped.length === 2) {
    moves++;
    document.getElementById('moves').textContent = moves;
    
    // Check if they match
    setTimeout(() => checkMatch(), 600);
  }
}

// Check if cards match
function checkMatch() {
  const [first, second] = flipped;
  const gameBoard = document.getElementById('memoryGame');
  const cards_elements = gameBoard.querySelectorAll('.memory-card');
  
  if (cards[first] === cards[second]) {
    // Match found!
    matched.push(first, second);
    matchCount++;
    document.getElementById('matches').textContent = matchCount;
    
    cards_elements[first].classList.add('matched');
    cards_elements[second].classList.add('matched');
    
    flipped = [];
    
    // Check if game won
    if (matched.length === cards.length) {
      endGame();
    }
  } else {
    // No match - flip back
    cards_elements[first].textContent = '?';
    cards_elements[second].textContent = '?';
    cards_elements[first].classList.remove('flipped');
    cards_elements[second].classList.remove('flipped');
    
    flipped = [];
  }
}

// Start timer
function startTimer() {
  timerInterval = setInterval(() => {
    seconds++;
    document.getElementById('timer').textContent = seconds + 's';
  }, 1000);
}

// End game
function endGame() {
  gameStarted = false;
  clearInterval(timerInterval);
  
  const message = `🎉 You Won! ${moves} moves in ${seconds} seconds!`;
  document.getElementById('gameMessage').textContent = message;
}

// Reset game
function resetGame() {
  initGame(cards.length);
}

// Easy mode (8 cards)
function easyMode() {
  initGame(8);
}

// Hard mode (16 cards)
function hardMode() {
  initGame(16);
}

// Start game on page load
window.addEventListener('load', () => {
  initGame(8);
});

// ===== ROCK PAPER SCISSORS GAME CODE =====

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

const choices = {
  rock: '🪨',
  paper: '📄',
  scissors: '✂️'
};

// Play RPS
function playRPS(playerChoice) {
  // Computer makes random choice
  const computerChoices = ['rock', 'paper', 'scissors'];
  const computerChoice = computerChoices[Math.floor(Math.random() * 3)];
  
  // Display choices
  document.getElementById('playerChoice').textContent = choices[playerChoice];
  document.getElementById('computerChoice').textContent = choices[computerChoice];
  
  // Add animation
  document.getElementById('playerChoice').style.animation = 'none';
  document.getElementById('computerChoice').style.animation = 'none';
  
  setTimeout(() => {
    document.getElementById('playerChoice').style.animation = 'bounce 0.6s ease-out';
    document.getElementById('computerChoice').style.animation = 'bounce 0.6s ease-out';
  }, 10);
  
  // Determine winner
  let result = '';
  
  if (playerChoice === computerChoice) {
    result = '🤝 It\'s a Draw!';
    drawScore++;
    document.getElementById('drawScore').textContent = drawScore;
  } else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    result = '🎉 You Win!';
    playerScore++;
    document.getElementById('playerScore').textContent = playerScore;
  } else {
    result = '🤖 Computer Wins!';
    computerScore++;
    document.getElementById('computerScore').textContent = computerScore;
  }
  
  // Display result
  document.getElementById('rpsMessage').textContent = result;
}

// Reset RPS scores
function resetRPS() {
  playerScore = 0;
  computerScore = 0;
  drawScore = 0;
  
  document.getElementById('playerScore').textContent = '0';
  document.getElementById('computerScore').textContent = '0';
  document.getElementById('drawScore').textContent = '0';
  document.getElementById('playerChoice').textContent = '👋';
  document.getElementById('computerChoice').textContent = '👋';
  document.getElementById('rpsMessage').textContent = 'Make your move!';
}