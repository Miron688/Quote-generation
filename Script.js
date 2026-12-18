const header = document.getElementById('header')
const button = document.getElementById('changeTextBtn')
const quote = document.getElementById('quote')
let firstParteQuote = [
    'Программирование сегодня-',
    'Не волнуйтесь если ',
    'Иногда лучше остаться спать дома в понедельник, если ',
    'Удивляют люди ,которые думают, что ' ,
    'Есть всего 2 типа языков программирования: те, на которые люди ругаются, и те, которые ',
    'Неработущая программа обычно приносит меньше вреда, чем '
]
let secondParteQuote = [
    'гонка разработчиков программ',
    'Что-то не работает',
    'Провести всю неделю в отладке написанного в понедельник кода это плохо ',
    'Ненавидят компьютера',
    'Никто не использует',
    'плохой код '
]
function generationQuote() {
    console.log('Создать цитату')
    // Функция 1. Возвращает случайный элемент  из массивма с цитатой
    function getRandomElement(arr, endInex) {
        return  arr[Math.floor(Math.random() * endInex)]
    }
    // Две переменные, для рандомной первой и второй части цитаты
    const randomFirstQuote = getRandomElement(firstParteQuote, secondParteQuote.length)
    const randomSecondQuote =  getRandomElement(secondParteQuote, firstParteQuote.length)
    // Переменные с полной цитатой
    const fullQuote = randomFirstQuote + randomSecondQuote
    // Функция 2. Скрывает текущую цитату
    function  showQuote() {
        quote.textContent = fullQuote
        quote.style.textAlign = 'center'
        if (fullQuote.length < 48) {
            quote.style.fontSize = 42 + 'px'
        }
        else {
            quote.style.fontSize = 32 + 'px'
        }
        quote.classList.add('show')

    }
    // Функция 3. Показывает Новую цитату
    function hide() {
        quote.classList.remove("show")
        setTimeout(showQuote, 500)
    }
    hide()
}
generationQuote()
