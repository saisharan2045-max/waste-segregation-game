const items = [
  { emoji: "🍌", type: "wet" },
  { emoji: "🍎", type: "wet" },
  { emoji: "📄", type: "dry" },
  { emoji: "🧴", type: "dry" },
  { emoji: "🔋", type: "hazard" }
];

let score = 0;
let index = 0;

const itemDiv = document.getElementById("item");
const resultDiv = document.getElementById("result");
const scoreDiv = document.getElementById("score");

function loadItem() {
  itemDiv.textContent = items[index].emoji;
}

function checkAnswer(choice) {
  if (choice === items[index].type) {
    score += 10;
    resultDiv.textContent = "✅ Correct!";
    resultDiv.style.color = "green";
  } else {
    score -= 5;
    resultDiv.textContent = "❌ Wrong!";
    resultDiv.style.color = "red";
  }

  scoreDiv.textContent = "Score: " + score;
  index = (index + 1) % items.length;
  loadItem();
}

loadItem();
