// DOM Elements
const headsInput = document.getElementById('heads-option');
const tailsInput = document.getElementById('tails-option');
const tossBtn = document.getElementById('toss-btn');
const resetBtn = document.getElementById('reset-btn');
const clearStatsBtn = document.getElementById('clear-stats-btn');

const coinContainer = document.getElementById('coin-container');
const coin = document.getElementById('coin');
const resultSection = document.getElementById('result-section');
const resultValue = document.getElementById('result-value');
const resultMeaning = document.getElementById('result-meaning');

const headsCount = document.getElementById('heads-count');
const tailsCount = document.getElementById('tails-count');
const totalTosses = document.getElementById('total-tosses');

// State
let stats = {
    heads: 0,
    tails: 0
};

// Load stats from localStorage
function loadStats() {
    const savedStats = localStorage.getItem('coinTossStats');
    if (savedStats) {
        stats = JSON.parse(savedStats);
        updateStatsDisplay();
    }
}

// Save stats to localStorage
function saveStats() {
    localStorage.setItem('coinTossStats', JSON.stringify(stats));
}

// Update stats display
function updateStatsDisplay() {
    headsCount.textContent = stats.heads;
    tailsCount.textContent = stats.tails;
    totalTosses.textContent = stats.heads + stats.tails;
}

// Perform coin toss
function tossCoin() {
    const headsOption = headsInput.value.trim() || 'Heads';
    const tailsOption = tailsInput.value.trim() || 'Tails';

    // Generate random result
    const isHeads = Math.random() < 0.5;

    // Update stats
    if (isHeads) {
        stats.heads++;
    } else {
        stats.tails++;
    }
    saveStats();
    updateStatsDisplay();

    // Show coin animation
    coinContainer.classList.remove('hidden');
    resultSection.classList.add('hidden');

    // Set animation
    coin.classList.remove('heads', 'tails');

    // Trigger animation by accessing offset
    void coin.offsetWidth;

    coin.classList.add(isHeads ? 'heads' : 'tails');

    // Show result after animation
    setTimeout(() => {
        resultValue.textContent = isHeads ? headsOption : tailsOption;
        resultMeaning.textContent = `${isHeads ? headsOption : tailsOption} it is!`;
        resultSection.classList.remove('hidden');
    }, 600);
}

// Reset to initial state
function resetToss() {
    coinContainer.classList.add('hidden');
    resultSection.classList.add('hidden');
    coin.classList.remove('heads', 'tails');
}

// Clear statistics
function clearStats() {
    if (confirm('Are you sure you want to clear all statistics?')) {
        stats = { heads: 0, tails: 0 };
        saveStats();
        updateStatsDisplay();
    }
}

// Event listeners
tossBtn.addEventListener('click', tossCoin);
resetBtn.addEventListener('click', resetToss);
clearStatsBtn.addEventListener('click', clearStats);

// Allow Enter key to toss
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        tossCoin();
    }
});

// Initialize
loadStats();
