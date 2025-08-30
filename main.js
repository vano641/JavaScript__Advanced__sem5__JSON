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

