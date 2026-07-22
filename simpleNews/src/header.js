import outCards from "./outCards.js";
import { switchToAdd } from "./router.js";
import { switchToMain } from "./router.js";

let navLinks = document.querySelector('.nav');
navLinks.addEventListener('click', function (event) {
    event.preventDefault();
    let target = event.target;
    activateTagCss();
    let tag = target.id;
    let tagNews = tag === 'news' ? news : news.filter(n => n.tag === tag);
    outCards(tagNews, newsMainCardConfig);

    function activateTagCss() {
        for (let div of navLinks.children)
            div.className = '';
        target.className = 'active';
    }
})


let searchInput = document.getElementById('search-input-container');
let search = document.querySelector('.Profile #search');
search.addEventListener('click', function () {
    searchInput.style.display = searchInput.style.display === 'none' ? 'block' : 'none';
});

searchInput.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter') {return}
    let searchText = event.target.value;
    let resultNews = news.filter(n => ~n.title.indexOf(searchText) || ~n.description.indexOf(searchText));
    outCards(resultNews, newsMainCardConfig);
    switchToMain();
});

let addPageLink = document.getElementById('add-page-link');
addPageLink.addEventListener('click', function (event) {
    switchToAdd();
});

