// Games data - each game uses an iframe embed URL
const games = [
    {
        id: 1,
        name: "Slope",
        category: "arcade",
        icon: "🎱",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/slope/)"
    },
    {
        id: 2,
        name: "Retro Bowl",
        category: "sports",
        icon: "🏈",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/retro-bowl/)"
    },
    {
        id: 3,
        name: "1v1.LOL",
        category: "action",
        icon: "🔫",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/1v1lol/)"
    },
    {
        id: 4,
        name: "Moto X3M",
        category: "racing",
        icon: "🏍️",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/moto-x3m/)"
    },
    {
        id: 5,
        name: "Geometry Dash",
        category: "arcade",
        icon: "🔷",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/geometry-dash/)"
    },
    {
        id: 6,
        name: "Cookie Clicker",
        category: "puzzle",
        icon: "🍪",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/cookie-clicker/)"
    },
    {
        id: 7,
        name: "Subway Surfers",
        category: "arcade",
        icon: "🛹",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/subway-surfers/)"
    },
    {
        id: 8,
        name: "Drift Hunters",
        category: "racing",
        icon: "🚗",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/drift-hunters/)"
    },
    {
        id: 9,
        name: "Basketball Stars",
        category: "sports",
        icon: "🏀",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/basketball-stars/)"
    },
    {
        id: 10,
        name: "Among Us",
        category: "action",
        icon: "🚀",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/among-us-single-player/)"
    },
    {
        id: 11,
        name: "Flappy Bird",
        category: "arcade",
        icon: "🐦",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/flappy-bird/)"
    },
    {
        id: 12,
        name: "2048",
        category: "puzzle",
        icon: "🔢",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/2048/)"
    },
    {
        id: 13,
        name: "Run 3",
        category: "arcade",
        icon: "🏃",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/run-3/)"
    },
    {
        id: 14,
        name: "Happy Wheels",
        category: "action",
        icon: "🎡",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/happy-wheels/)"
    },
    {
        id: 15,
        name: "Tetris",
        category: "puzzle",
        icon: "🧱",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/tetris/)"
    },
    {
        id: 16,
        name: "Drift Boss",
        category: "racing",
        icon: "🏎️",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/drift-boss/)"
    },
    {
        id: 17,
        name: "Monkey Mart",
        category: "puzzle",
        icon: "🐒",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/monkey-mart/)"
    },
    {
        id: 18,
        name: "OvO",
        category: "arcade",
        icon: "⭕",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/ovo/)"
    },
    {
        id: 19,
        name: "Stickman Hook",
        category: "arcade",
        icon: "🪝",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/stickman-hook/)"
    },
    {
        id: 20,
        name: "Basket Random",
        category: "sports",
        icon: "🏀",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/basket-random/)"
    },
    {
        id: 21,
        name: "Snow Rider 3D",
        category: "racing",
        icon: "🎿",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/snow-rider-3d/)"
    },
    {
        id: 22,
        name: "Eggy Car",
        category: "racing",
        icon: "🥚",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/eggy-car/)"
    },
    {
        id: 23,
        name: "Crossy Road",
        category: "arcade",
        icon: "🐔",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/crossy-road/)"
    },
    {
        id: 24,
        name: "Paper.io 2",
        category: "action",
        icon: "📄",
        url: "[ubg77.github.io](https://ubg77.github.io/edit/paper-io-2/)"
    }
];

// DOM Elements
const gameGrid = document.getElementById('gameGrid');
const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.category-btn');
const modal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const gameFrame = document.getElementById('gameFrame');
const closeModal = document.getElementById('closeModal');
const fullscreenBtn = document.getElementById('fullscreenBtn');

let currentCategory = 'all';

// Render games
function renderGames(gamesToRender) {
    if (gamesToRender.length === 0) {
        gameGrid.innerHTML = '<div class="no-games"><h3>No games found</h3><p>Try a different search or category</p></div>';
        return;
    }
    
    gameGrid.innerHTML = gamesToRender.map(game => `
        <div class="game-card" data-id="${game.id}">
            <div class="game-thumbnail">${game.icon}</div>
            <div class="game-info">
                <h3>${game.name}</h3>
                <span class="category-tag">${game.category}</span>
            </div>
        </div>
    `).join('');
    
    // Add click listeners
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => openGame(parseInt(card.dataset.id)));
    });
}

// Filter games
function filterGames() {
    const searchTerm = searchInput.value.toLowerCase();
    
    let filtered = games.filter(game => {
        const matchesSearch = game.name.toLowerCase().includes(searchTerm);
        const matchesCategory = currentCategory === 'all' || game.category === currentCategory;
        return matchesSearch && matchesCategory;
    });
    
    renderGames(filtered);
}

// Open game in modal
function openGame(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    modalTitle.textContent = game.name;
    gameFrame.src = game.url;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeGameModal() {
    modal.classList.remove('active');
    gameFrame.src = '';
    document.body.style.overflow = '';
}

// Fullscreen
function toggleFullscreen() {
    const container = document.querySelector('.game-container');
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        container.requestFullscreen().catch(err => {
            // Try iframe fullscreen as fallback
            gameFrame.requestFullscreen().catch(e => console.log('Fullscreen not supported'));
        });
    }
}

// Event Listeners
searchInput.addEventListener('input', filterGames);

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        filterGames();
    });
});

closeModal.addEventListener('click', closeGameModal);
fullscreenBtn.addEventListener('click', toggleFullscreen);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeGameModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeGameModal();
});

// Initial render
renderGames(games);
