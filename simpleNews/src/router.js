import { addNews } from './backend.js';
import { activateMainPage } from './index.js';

let mainPage = document.getElementById('main-page')
let addPage = document.getElementById('addPage')
let newsPage = document.getElementById('news-page')

export function switchToAdd() {
    mainPage.style.display = 'none'
    addPage.style.display = 'flex'
}

export function switchToMain() {
    mainPage.style.display = 'flex'
    addPage.style.display = 'none'
}

export function switchToNews() {
    mainPage.style.display = 'none'
    newsPage.style.display = 'flex'
    addPage.style.display = 'none'
}

let file = document.getElementById('file')
let label = document.getElementById("file-label");
let imageContainer = document.getElementById('image-container')
file.addEventListener('change', function () {
    imageContainer.style.background = `url(${URL.createObjectURL(file.files[0])}) no-repeat center center / cover`
    label.style.display = "none";
})

let cancel = document.getElementById('cancel')
let form = document.querySelector('.add-news-form')
let fullText = document.getElementById('full-text')
cancel.addEventListener('click', function (event) {
    event.preventDefault()
    form.reset()
    imageContainer.style.background = ''
    fullText.innerText = ''
})

let submit = document.getElementById('confirm');
submit.addEventListener('click', (event) => {
    event.preventDefault();
    let newArticle = {
        text: fullText.innerText,
        tag: form.elements.tag.value,
        title: form.elements.title.value,
        img: URL.createObjectURL(file.files[0]),
        date: new Date()
    };
    addNews(newArticle);
    activateMainPage()
    switchToMain();
});
