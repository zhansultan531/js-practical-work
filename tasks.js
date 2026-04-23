// ===== ФУНКЦИИ С ЧИСЛАМИ =====

// 1. Квадрат числа
function square(n) {
  return n * n;
}

// 2. Делится ли на 3
function isDivisibleBy3(n) {
  return n % 3 === 0;
}

// 3. Остаток от деления
function remainder(a, b) {
  return a % b;
}

// 4. Цельсий → Фаренгейт
function celsiusToFahrenheit(c) {
  return c * 9 / 5 + 32;
}

// 5. Наибольшее из трёх чисел
function maxOfThree(a, b, c) {
  if (a >= b && a >= c) return a;
  if (b >= a && b >= c) return b;
  return c;
}


// ===== СТРОКИ =====

// 6. Строка в верхний регистр
function toUpperCase(str) {
  return str.toUpperCase();
}

// 7. Удалить все пробелы
function removeSpaces(str) {
  return str.split(' ').join('');
}

// 8. Заменить 'a' на 'o'
function replaceAtoO(str) {
  return str.split('a').join('o');
}

// 9. Количество символов без .length
function countChars(str) {
  let count = 0;
  for (let char of str) count++;
  return count;
}

// 10. Содержит ли строка подстроку
function containsSubstring(str, sub) {
  return str.includes(sub);
}


// ===== МАССИВЫ =====

// 11. Сумма чётных чисел массива
function sumEvenNumbers(arr) {
  return arr.filter(n => n % 2 === 0).reduce((sum, n) => sum + n, 0);
}

// 12. Количество элементов больше заданного числа
function countGreaterThan(arr, num) {
  return arr.filter(n => n > num).length;
}

// 13. Удалить первый элемент
function removeFirst(arr) {
  return arr.slice(1);
}

// 14. Добавить элемент в начало
function addToStart(arr, elem) {
  return [elem, ...arr];
}

// 15. Максимальное значение
function findMax(arr) {
  let max = arr[0];
  for (let n of arr) if (n > max) max = n;
  return max;
}

// 16. Минимальное значение
function findMin(arr) {
  let min = arr[0];
  for (let n of arr) if (n < min) min = n;
  return min;
}

// 17. Развернуть массив вручную
function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) result.push(arr[i]);
  return result;
}

// 18. Сумма элементов на чётных индексах
function sumEvenIndexes(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i += 2) sum += arr[i];
  return sum;
}

// 19. Копия массива
function copyArray(arr) {
  return [...arr];
}

// 20. Есть ли элемент в массиве
function containsElement(arr, elem) {
  return arr.includes(elem);
}


// ===== ОБЪЕКТЫ =====

// 21. Объект пользователя
const user = { name: "Алия", age: 20 };

// 22. Все ключи объекта
function getKeys(obj) {
  return Object.keys(obj);
}

// 23. Все значения объекта
function getValues(obj) {
  return Object.values(obj);
}

// 24. Добавить свойство
function addProperty(obj, key, value) {
  obj[key] = value;
  return obj;
}

// 25. Удалить свойство
function deleteProperty(obj, key) {
  delete obj[key];
  return obj;
}


// ===== DOM =====

// 26. Изменить цвет текста при клике
document.getElementById('myText').addEventListener('click', function () {
  this.style.color = 'red';
});

// 27. Скрыть элемент при нажатии кнопки
document.getElementById('hideBtn').addEventListener('click', function () {
  document.getElementById('myElement').style.display = 'none';
});

// 28. Показать значение input
document.getElementById('showBtn').addEventListener('click', function () {
  const value = document.getElementById('myInput').value;
  alert(value);
});

// 29. Добавить элемент в список
document.getElementById('addBtn').addEventListener('click', function () {
  const li = document.createElement('li');
  li.textContent = 'Новый элемент';
  document.getElementById('myList').appendChild(li);
});

// 30. Очистить поле после отправки
document.getElementById('submitBtn').addEventListener('click', function () {
  document.getElementById('myInput').value = '';
});
