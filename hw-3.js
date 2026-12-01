// Задание 1. Дважды вывести «Привет»
for (let i = 1; i <= 2; i++) {
    console.log('Привет');
}

// Задание 2. Числа от 1 до 5
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Задание 3. Числа от 7 до 22
for (let i = 7; i <= 22; i++) {
    console.log(i);
}

// Задание 4. Сотрудники и зарплаты
let obj = {
    'Коля': '200',
    'Вася': '300',
    'Петя': '400'
};

for (let name in obj) {
    console.log(`${name} — зарплата ${obj[name]} долларов`);
}

// Задание 5. Деление числа на 2
let n = 1000;
let num = 0;

while (n >= 50) {
    n /= 2;
    num++;
}

console.log(`Результат деления: ${n}`);
console.log(`Количество итераций: ${num}`);

// Задание 6. Напоминания по пятницам
let firstFriday = 3;

for (let day = firstFriday; day <= 31; day += 7) {
    console.log(
        `Сегодня пятница, ${day}-е число. Необходимо подготовить отчет.`
    );
}

// Дополнительное задание 1. Вычитание числа 7
let k = 100;
let iterations = 0;

while (k >= 0) {
    k -= 7;
    iterations++;
}

console.log(`Результат вычитания: ${k}`);
console.log(`Количество итераций: ${iterations}`);

// Дополнительное задание 2. Месяцы года
let months = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь'
];

for (let i = 0; i < months.length; i++) {
    console.log(`${i + 1}. ${months[i]}`);
}

// Дополнительное задание 3. Информация о книге
let book = {
    'название': 'Евгений Онегин',
    'автор': 'Александр Пушкин',
    'год издания': 1833,
    'жанр': 'Роман в стихах'
};

for (let key in book) {
    console.log(`${key}: ${book[key]}`);
}

// Дополнительное задание 4. Минимальное случайное число
let numbers = [];

for (let i = 0; i < 10; i++) {
    numbers[i] = Math.floor(Math.random() * 100) + 1;
}

let min = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < min) {
        min = numbers[i];
    }
}

console.log('Массив случайных чисел:', numbers);
console.log(`Минимальное число: ${min}`);