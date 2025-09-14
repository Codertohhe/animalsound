document.addEventListener("DOMContentLoaded", () => {
  const animalCategories = {
    home: [
      { name: "Cat", sound: "sounds/catsound.mp3", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop&crop=face" },
      { name: "Dog", sound: "sounds/dogsound.mp3", img: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop&crop=face" },
      { name: "Rabbit", sound: "sounds/rabbit.mp3", img: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=400&fit=crop&crop=face" },
      { name: "Hamster", sound: "sounds/hamster.mp3", img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop&crop=face" }
    ],
    wild: [
      { name: "Lion", sound: "sounds/lionsound.mp3", img: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=400&fit=crop&crop=face" },
      { name: "Tiger", sound: "sounds/tigersound.mp3", img: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400&h=400&fit=crop&crop=face" },
      { name: "Elephant", sound: "sounds/elephnatsound.mp3", img: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&h=400&fit=crop" },
      { name: "Bear", sound: "sounds/bear.mp3", img: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&h=400&fit=crop" },
      { name: "Monkey", sound: "sounds/monkeysound.mp3", img: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=400&h=400&fit=crop&crop=face" },
      { name: "Giraffe", sound: "sounds/giraffe.mp3", img: "https://images.unsplash.com/photo-1512636618879-b31f7c0b0b0a?w=400&h=400&fit=crop" },
      { name: "Zebra", sound: "sounds/zebra.mp3", img: "https://images.unsplash.com/photo-1544966503-7cc4ac81b4c8?w=400&h=400&fit=crop" },
      { name: "Wolf", sound: "sounds/wolf.mp3", img: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=400&h=400&fit=crop&crop=face" }
    ],
    birds: [
      { name: "Eagle", sound: "sounds/eagle.mp3", img: "https://images.unsplash.com/photo-1551085254-e96b210db58b?w=400&h=400&fit=crop&crop=face" },
      { name: "Owl", sound: "sounds/owl.mp3", img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=400&fit=crop&crop=face" },
      { name: "Parrot", sound: "sounds/parrot.mp3", img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop&crop=face" },
      { name: "Peacock", sound: "sounds/peacock.mp3", img: "https://images.unsplash.com/photo-1548550023-8bdb5b9a3b55?w=400&h=400&fit=crop&crop=face" },
      { name: "Flamingo", sound: "sounds/flamingo.mp3", img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop&crop=face" },
      { name: "Penguin", sound: "sounds/penguin.mp3", img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=400&fit=crop&crop=face" }
    ],
    farm: [
      { name: "Cow", sound: "sounds/cowsound.mp3", img: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?q=80&w=788&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { name: "Pig", sound: "sounds/pig.mp3", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop&crop=face" },
      { name: "Sheep", sound: "sounds/sheep.mp3", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop" },
      { name: "Horse", sound: "sounds/horse.mp3", img: "https://images.unsplash.com/photo-1544966503-7cc4ac81b4c8?w=400&h=400&fit=crop" },
      { name: "Duck", sound: "sounds/duck.mp3", img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop&crop=face" },
      { name: "Chicken", sound: "sounds/chicken.mp3", img: "https://images.unsplash.com/photo-1548550023-8bdb5b9a3b55?w=400&h=400&fit=crop&crop=face" },
      { name: "Goat", sound: "sounds/goat.mp3", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop" },
      { name: "Rooster", sound: "sounds/rooster.mp3", img: "https://images.unsplash.com/photo-1548550023-8bdb5b9a3b55?w=400&h=400&fit=crop&crop=face" }
    ]
  };

  const startBtn = document.getElementById("startBtn");
  const startScreen = document.getElementById("startScreen");
  const categoryScreen = document.getElementById("categoryScreen");
  const loadingScreen = document.getElementById("loadingScreen");
  const gameScreen = document.getElementById("gameScreen");
  const gameArea = document.getElementById("gameArea");

  let currentPage = 0;
  let currentAnimals = [];
  const animalsPerPage = 4;

  startBtn.addEventListener("click", () => {
    startScreen.classList.add("hidden");
    categoryScreen.classList.remove("hidden");
  });

  // Category selection event listeners
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const category = card.getAttribute('data-category');
      currentAnimals = animalCategories[category];
      categoryScreen.classList.add("hidden");
      loadingScreen.classList.remove("hidden");

      setTimeout(() => {
        loadingScreen.classList.add("hidden");
        gameScreen.classList.remove("hidden");
        launchGame();
      }, 2000); // 2 seconds loading
    });
  });

  function launchGame() {
    gameArea.innerHTML = `
      <div class="game-header">
        <button id="prevBtn" class="nav-btn">←</button>
        <button id="soundBtn" class="sound-btn">🔊</button>
        <button id="nextBtn" class="nav-btn">→</button>
      </div>
      <div id="pageIndicator" class="page-indicator"></div>
      <div id="animalsGrid" class="animals-grid"></div>
    `;
    
    displayAnimals();
    setupEventListeners();
  }

  function displayAnimals() {
    const animalsGrid = document.getElementById("animalsGrid");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");
    
    animalsGrid.innerHTML = "";
    
    const startIndex = currentPage * animalsPerPage;
    const endIndex = Math.min(startIndex + animalsPerPage, currentAnimals.length);
    
    for (let i = startIndex; i < endIndex; i++) {
      const animal = currentAnimals[i];
      const card = document.createElement("div");
      card.className = "animal-card";
      card.style.backgroundColor = getRandomColor();
      card.innerHTML = `
        <img src="${animal.img}" alt="${animal.name}" />
        <p>${animal.name}</p>
      `;
      card.addEventListener("click", () => {
        // Add visual feedback
        card.style.transform = "scale(0.95)";
        card.style.borderColor = "#FF6B6B";
        
        // Play sound
        playSound(animal.sound);
        
        // Reset visual feedback after a short delay
        setTimeout(() => {
          card.style.transform = "";
          card.style.borderColor = "";
        }, 200);
      });
      animalsGrid.appendChild(card);
    }
    
    // Update navigation button states
    const maxPages = Math.ceil(currentAnimals.length / animalsPerPage) - 1;
    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage >= maxPages;
    
    // Update page indicator
    pageIndicator.innerHTML = `Page ${currentPage + 1} of ${maxPages + 1}`;
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const soundBtn = document.getElementById("soundBtn");
    const closeBtn = document.getElementById("closeBtn");

    prevBtn.addEventListener("click", () => {
      if (currentPage > 0) {
        currentPage--;
        displayAnimals();
      }
    });

    nextBtn.addEventListener("click", () => {
      const maxPages = Math.ceil(currentAnimals.length / animalsPerPage) - 1;
      if (currentPage < maxPages) {
        currentPage++;
        displayAnimals();
      }
    });

    soundBtn.addEventListener("click", () => {
      // Play a random animal sound from current category
      const randomAnimal = currentAnimals[Math.floor(Math.random() * currentAnimals.length)];
      playSound(randomAnimal.sound);
    });

    closeBtn.addEventListener("click", () => {
      gameScreen.classList.add("hidden");
      categoryScreen.classList.remove("hidden");
      currentPage = 0; // Reset to first page
    });
  }

  function getRandomColor() {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function playSound(src) {
    const audio = new Audio(src);
    audio.play();
  }
});
