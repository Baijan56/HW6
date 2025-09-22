// ========== Задание 1 ==========
let name = "John";
let age = 25;
let empty;

console.log(empty);     // undefined
console.log(false);
console.log(true);
console.log(NaN);
console.log(typeof age);   // number
console.log(typeof name);  // string

// ========== Задание 2 ==========
let input = prompt("Введите сумму покупки:");
let amount = Number(input);

if (isNaN(amount) || amount <= 0) {
  console.log("Ошибка! Введите корректное число.");
} else {
  let discount = 0;

  if (amount < 1000) {
    discount = 0;
  } else if (amount >= 1000 && amount < 5000) {
    discount = 5;
  } else if (amount >= 5000 && amount <= 10000) {
    discount = 10;
  } else {
    discount = 15;
  }

  let finalPrice = amount - (amount * discount / 100);
  finalPrice = finalPrice.toFixed(2);

  console.log("Сумма покупки: " + amount + " руб.");
  console.log("Скидка: " + discount + "%");
  console.log("Итоговая сумма: " + finalPrice + " руб.");
}
