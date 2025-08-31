const div1 = document.createElement('div');

const body1 = document.querySelector('body');
body1.appendChild(div1);

let parseData = JSON.parse(data); // преобразуем в объект элемент data из data.js
console.log(parseData);

parseData.message.forEach(element => {
    div1.insertAdjacentHTML('beforeend', `
        <figure>
            <img src="${element}" />
            <figcaption>An elephant at sunset</figcaption>
        </figure>`)
});

// Сделаем забор JSON данных по ссылке http://jsonplaceholder.typicode.com/users

const url = 'http://jsonplaceholder.typicode.com/users';
// будет вызываться ф-ция getData куда переданна ссылка с потециальным JSON
async function getData(url) {
    const response = await fetch(url); // переменная ожидает выполнения метода 
    // fetch(отправляет запрос на сервер для получения от него ответа
    // (сервер работает/не работает, ошибки/ДАННЫЕ итд), ответ пристоится response)

    const json_data = await response.json(); // метод .json() вытащит Данные из response
    return json_data;
}

// Добавим обработку ошибок в случае если Сервер не отвечает
try {
    const myData = await getData(url); // ожидаем выполнения асинхронной ф-ции
    console.log(myData);
    myData.forEach(element => {
        div1.insertAdjacentHTML('beforeend', `
            <h2>${element.name}</h2>
            <p>${element.email}</p>`) // в html выводим данные name(h2), email
    });
} catch (error) {
    console.log(`Ошибка ${error.message}`);
}

// ЗАПУСКАЕМ ЧЕРЕЗ КНОПКУ Go Live в vsc => в браузере в консоли Array(10) это наши данные