// ДЗ №5. Массивы и викторина

// Задание 1. Выводим элементы до 10 включительно
const numbers1 = [1, 5, 4, 10, 0, 3];

console.log('Задание 1:');

for (let i = 0; i < numbers1.length; i++) {
  console.log(numbers1[i]);

  if (numbers1[i] === 10) {
    break;
  }
}

// Задание 2. Находим индекс числа 4
const numbers2 = [1, 5, 4, 10, 0, 3];

console.log('Задание 2:', numbers2.indexOf(4)); // 2

// Задание 3. Объединяем элементы через пробел
const numbers3 = [1, 3, 5, 10, 20];

console.log('Задание 3:', numbers3.join(' '));

// Задание 4. Создаём многомерный массив
const matrix = [];

for (let i = 0; i < 3; i++) {
  const row = [];

  for (let j = 0; j < 3; j++) {
    row.push(1);
  }

  matrix.push(row);
}

console.log('Задание 4:', matrix);

// Задание 5. Добавляем три двойки
const numbers5 = [1, 1, 1];

numbers5.push(2, 2, 2);

console.log('Задание 5:', numbers5);

// Задание 6. Сортируем и удаляем букву
const numbers6 = [9, 8, 7, 'a', 6, 5];

numbers6.sort();

const sortedNumbers = numbers6.filter(value => value !== 'a');

console.log('Задание 6:', sortedNumbers);
// [5, 6, 7, 8, 9]

// Задание 7. Угадываем число из массива
function guessArrayNumber() {
  const numbers = [9, 8, 7, 6, 5];
  const answer = prompt(
    'Учебное задание 7. Угадай число от 1 до 10:'
  );

  if (answer === null) {
    return;
  }

  const number = Number(answer);

  if (numbers.includes(number)) {
    alert('Угадал');
  } else {
    alert('Не угадал');
  }
}

// Задание 8. Переворачиваем строку
let text = 'abcdef';

text = text.split('').reverse().join('');

console.log('Задание 8:', text); // fedcba

// Задание 9. Объединяем вложенные массивы
const nestedNumbers = [[1, 2, 3], [4, 5, 6]];

const flatNumbers = [
  ...nestedNumbers[0],
  ...nestedNumbers[1],
];

console.log('Задание 9:', flatNumbers);

// Задание 10. Выводим суммы соседних элементов
const numbers10 = [1, 3, 5, 7, 9];

console.log('Задание 10:');

for (let i = 0; i < numbers10.length - 1; i++) {
  console.log(numbers10[i] + numbers10[i + 1]);
}

// Задание 11. Возвращаем массив квадратов
function getSquares(numbers) {
  return numbers.map(number => number ** 2);
}

console.log('Задание 11:', getSquares([1, 2, 3, -4]));

// Задание 12. Возвращаем массив длин слов
function getWordLengths(words) {
  return words.map(word => word.length);
}

console.log(
  'Задание 12:',
  getWordLengths(['кот', 'собака', 'дом'])
);

// Задание 13. Возвращаем отрицательные числа
function getNegativeNumbers(numbers) {
  return numbers.filter(number => number < 0);
}

console.log(
  'Задание 13:',
  getNegativeNumbers([1, -2, 0, -3, 4, -5])
);

// Задание 14. Случайные числа от 0 до 10 и чётные значения
const numbers14 = [];

for (let i = 0; i < 10; i++) {
  numbers14.push(Math.floor(Math.random() * 11));
}

const evenNumbers = numbers14.filter(
  number => number % 2 === 0
);

console.log('Задание 14, исходный массив:', numbers14);
console.log('Задание 14, чётные числа:', evenNumbers);

// Задание 15. Среднее арифметическое шести чисел
const numbers15 = [];

for (let i = 0; i < 6; i++) {
  numbers15.push(Math.floor(Math.random() * 10) + 1);
}

const sum = numbers15.reduce(
  (total, number) => total + number,
  0
);

const average = sum / numbers15.length;

console.log('Задание 15, исходный массив:', numbers15);
console.log('Задание 15, среднее:', average);

// Игра «Викторина»
const quiz = [
  {
    question: 'Какой цвет небо?',
    options: ['1. Красный', '2. Синий', '3. Зеленый'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько дней в неделе?',
    options: ['1. Шесть', '2. Семь', '3. Восемь'],
    correctAnswer: 2,
  },
  {
    question: 'Сколько у человека пальцев на одной руке?',
    options: ['1. Четыре', '2. Пять', '3. Шесть'],
    correctAnswer: 2,
  },
];

function startQuiz() {
  let correctCount = 0;

  for (let i = 0; i < quiz.length; i++) {
    const currentQuestion = quiz[i];

    const message =
      `Вопрос ${i + 1} из ${quiz.length}\n` +
      `${currentQuestion.question}\n\n` +
      `${currentQuestion.options.join('\n')}\n\n` +
      'Введите номер ответа: 1, 2 или 3.';

    const answer = prompt(message);

    if (answer === null) {
      alert(
        `Викторина прервана. Правильных ответов: ` +
        `${correctCount} из ${quiz.length}.`
      );

      return;
    }

    if (Number(answer) === currentQuestion.correctAnswer) {
      correctCount++;
    }
  }

  alert(
    `Правильных ответов: ${correctCount} из ${quiz.length}.`
  );
}

// Подключаем кнопку карточки «Простая викторина»
const quizButton = document.querySelector('#quiz button');

if (quizButton) {
  quizButton.addEventListener('click', startQuiz);
}

// Запускаем учебное задание 7 при открытии страницы
guessArrayNumber();