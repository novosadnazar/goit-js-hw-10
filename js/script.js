// Завдання "Таймер інтервалу": Створіть програму, яка виводить повідомлення кожну секунду за допомогою setInterval. Після 5 повідомлень зупиніть виконання інтервалу за допомогою clearInterval.
let count = 0;

const timerr = setInterval(() => {
  count += 1;
  if (count === 5) {
    clearInterval(timerr);
  }
//   alert("hello world");
}, 1000);

console.log(timerr);

// Завдання "Анімація елементів": Створіть кілька елементів на сторінці і реалізуйте просту анімацію, змінюючи їх розмір, положення чи стилі через певний інтервал за допомогою setInterval.
const box2El = document.querySelector(".box2");
let countt = 0;

const box2 = setInterval(() => {
  countt += 100;
  box2El.style.left = countt + "px";
  box2El.style.top = countt + "px";

  if (countt === 500) {
    clearInterval(box2);
  }
}, 2000);

// Завдання 3
// Завдання "Інтерактивна гра": Створіть просту інтерактивну гру, де гравець має натискати на елементи на сторінці протягом певного інтервалу часу, використовуючи setInterval. Реалізуйте лічильник очок та відслідковуйте кількість натисків гравця.


const scoreElement = document.querySelector(".score");
const timeElement = document.querySelector(".time");
const btnStart = document.querySelector(".startGameBtn");

let score = 0;
let time = 10;
let timer = null;
let gameStarted = false;

btnStart.addEventListener("click", () => {
   if (!gameStarted) {
     startGame();
     gameStarted = true;
   }

    if (time > 0) {
        score += 1;
        scoreElement.textContent = "рахунок:" + score
    }
});

const startGame = () => {
    timer = setInterval(() => {
        time--;
        timeElement.textContent = "час:" + time

        if (time <= 0) {
            clearInterval(timer)
            btnStart.disabled = true;
            alert(`гру завершено ваш результат ${score}`)
        }
    }, 1000)
}

// Завдання 4

// Завдання "Контроль часу": Створіть програму, яка дозволяє користувачу встановити певний час (у секундах) за допомогою введення з клавіатури. Потім використовуйте setTimeout або setInterval, щоб після встановленого часу вивести повідомлення.
let seconds = parseInt(prompt("Введіть кількість секунд для таймера:"));

if (isNaN(seconds) || seconds <= 0) {
    alert("Будь ласка, введіть правильне число секунд!");
    
} else {
  alert(`Таймер запущено на ${seconds} секунд...`);

  setTimeout(() => {
    alert("Час вийшов!");
  }, seconds * 1000);
}