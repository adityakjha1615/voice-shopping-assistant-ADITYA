let products = [];
let cart = [];
let total = 0;
let historyList = [];

// Load products
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    displayProducts(products);
    showRecommendations();
  });

// Display products
function displayProducts(items) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}">
      <h4>${product.name}</h4>
      <p>₹${product.price}</p>
      <p>⭐ ${product.rating}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    container.appendChild(card);
  });
}

// Recommendations
function showRecommendations() {
  const topRated = products.filter(p => p.rating > 4.4);
  displayRecommendationCards(topRated);
}

function displayRecommendationCards(items) {
  const container = document.getElementById("recommendations");
  container.innerHTML = "";

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}">
      <h4>${product.name}</h4>
      <p>₹${product.price}</p>
    `;

    container.appendChild(card);
  });
}

// Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  total += product.price;
  updateCart();
}

function updateCart() {
  const list = document.getElementById("cart-items");
  list.innerHTML = "";

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₹${item.price}
      <button class="delete-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    list.appendChild(li);
  });

  document.getElementById("total").textContent = total;
}

function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

// Voice Recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

document.getElementById("start-btn").onclick = () => {
  recognition.start();
};

recognition.onresult = function(event) {
  const command = event.results[0][0].transcript.toLowerCase();

  document.getElementById("command-text").textContent = command;
  speak("Showing results for " + command);

  const confirmEdit = confirm("You said: " + command + ". Keep it?");
  if (!confirmEdit) return;

  historyList.push(command);
  updateHistory();

  if (command.includes("electronics") || command.includes("phone") || command.includes("laptop")) {
    displayProducts(products.filter(p => p.category === "electronics"));
  }
  else if (command.includes("fashion") || command.includes("shoes") || command.includes("bag")) {
    displayProducts(products.filter(p => p.category === "fashion"));
  }
  else if (command.includes("cheap") || command.includes("low price")) {
    displayProducts(products.filter(p => p.price < 3000));
  }
  else if (command.includes("all")) {
    displayProducts(products);
  }
  else {
    speak("Command not recognized");
    document.getElementById("response").textContent = "Command not recognized";
  }
};

// Assistant voice response
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}

// Dark mode
document.getElementById("darkToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

// Clear voice
document.getElementById("clearVoice").onclick = () => {
  document.getElementById("command-text").textContent = "Say something...";
  document.getElementById("response").textContent = "";
  displayProducts(products);
};

// Command history
function updateHistory() {
  const history = document.getElementById("history");
  history.innerHTML = "";

  historyList.slice(-5).forEach(cmd => {
    const li = document.createElement("li");
    li.textContent = cmd;
    history.appendChild(li);
  });
}
