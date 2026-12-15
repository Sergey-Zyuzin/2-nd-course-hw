function toNumber(value) {
  if (typeof value !== 'number' && typeof value !== 'string') {
    return NaN;
  }

  if (String(value).trim() === '') {
    return NaN;
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return NaN;
  }

  return number;
}

// Задание 1. Меньшее из двух чисел
function getMinNumber(a, b) {
  if (a < b) {
    return a;
  }

  return b;
}
console.log('Задание 1:', getMinNumber(8, 4)); // 4
console.log('Равные числа:', getMinNumber(6, 6)); // 6

// Задание 2. Чётность числа
function getParity(number) {
  if (number % 2 === 0) {
    return 'Число четное';
  }

  return 'Число нечетное';
}

console.log('Задание 2:', getParity(8)); // Число четное
console.log('Задание 2:', getParity(7)); // Число нечетное

// Задание 3.1. Выводим квадрат в консоль
function printSquare(number) {
  console.log(number ** 2);
}

console.log('Задание 3.1:');
printSquare(5); // 25

// Задание 3.2. Возвращаем квадрат для дальнейшего использования
function getSquare(number) {
  return number ** 2;
}

const square = getSquare(5);
console.log('Задание 3.2:', square); // 25
console.log('Квадрат плюс 10:', square + 10); // 35

// Задание 4. Возраст
// Без аргумента функция сама задаёт вопрос через prompt().
function correctAge(value = prompt('Сколько вам лет?')) {
  const age = toNumber(value);

  if (isNaN(age) || age < 0 || !Number.isInteger(age)) {
    return 'Вы ввели неправильное значение';
  }

  if (age <= 12) {
    return 'Привет, друг!';
  }

  return 'Добро пожаловать!';
}

console.log('Задание 4, возраст -1:', correctAge(-1));
console.log('Задание 4, возраст 0:', correctAge(0));
console.log('Задание 4, возраст 12:', correctAge(12));
console.log('Задание 4, возраст 13:', correctAge(13));

// Задание 5. Произведение двух чисел с проверкой
function multiplyNumbers(first, second) {
  const a = toNumber(first);
  const b = toNumber(second);

  if (isNaN(a) || isNaN(b)) {
    return 'Одно или оба значения не являются числом';
  }

  return a * b;
}

console.log('Задание 5:', multiplyNumbers(2, 3)); // 6
console.log('Числовые строки:', multiplyNumbers('2', '3')); // 6
console.log('Неверный ввод:', multiplyNumbers('кот', 3));

// Задание 6. Куб числа
// Если аргумента нет, prompt() спросит число у пользователя.
function getCube(value = prompt('Введите число')) {
  const number = toNumber(value);

  if (isNaN(number)) {
    return 'Переданный параметр не является числом';
  }

  return `${number} в кубе равняется ${number ** 3}`;
}

console.log('Задание 6: проверка чисел от 0 до 10');

for (let number = 0; number <= 10; number++) {
  console.log(getCube(number));
}

console.log('Неверный ввод:', getCube('текст'));

// Задание 7. Общие методы двух кругов
// this.radius — радиус того объекта, у которого вызван метод.
function getArea() {
  return Math.PI * this.radius ** 2;
}

function getPerimeter() {
  return 2 * Math.PI * this.radius;
}

const circle1 = {
  radius: 5,
  getArea: getArea,
  getPerimeter: getPerimeter,
};

const circle2 = {
  radius: 10,
  getArea: getArea,
  getPerimeter: getPerimeter,
};

console.log('Задание 7, площадь circle1:', circle1.getArea());
console.log('Периметр circle1:', circle1.getPerimeter());
console.log('Площадь circle2:', circle2.getArea());
console.log('Периметр circle2:', circle2.getPerimeter());

// Проверяем задания 4 и 6 с настоящим вводом пользователя.
// Сначала появится запрос возраста и ответ, затем запрос числа и ответ.
alert(correctAge());
alert(getCube());