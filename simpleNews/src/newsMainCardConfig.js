import { DATE_OPTION, TAG_COLORS, TAG_NAMES } from "./options.js";
import { makeFriendlyNumbers, addImage, addStatistics, addTag, addNewsLinkClick } from "./helpers.js";


// export default function outBigCartNews(news) {
//     let bigCartContainer = document.getElementById('main-inner')
//     const template = bigCartContainer.querySelector('.big-news-container').cloneNode(true);
//     bigCartContainer.innerHTML = ''
//     for (let oneNew of news) {
//         const copy = template.cloneNode(true);
//         copy.style.display = 'block';
//         configCartNode(copy, oneNew);
//         bigCartContainer.appendChild(copy);
//     }
// }

// function cleanOldNews(newsContainer, newsCart) {

//     newsContainer.appendChild(newsCart);
// }

export default {
    id: 'main-news-container',
    configCardNode
}

function configCardNode(node, oneNews) {
    let { id, tag, date, title, description, commentsCount, likesCount, img } = oneNews
    node.style.display = 'block'
    node.id = id
    addImage(node, img);
    const infoContainer = node.querySelector('.info-container');
    if (infoContainer) {
        addInfo(infoContainer, tag, date, commentsCount, likesCount);
    }
    const linkContainer = node.querySelector('.link');
    if (linkContainer) {
        addTextContent(linkContainer, title, description);
    }
    node.style.cursor = "pointer";
    addNewsLinkClick(node, id);
}

// function addImage(node, src) {
//     node.src = src;
// }
function addTextContent(node, title, description) {
    node.querySelector('.title').innerText = title;
    node.querySelector('.text').innerText = description;
}
function addInfo(node, tag, date, commentsCount, likesCount) {
    const tagEl = node.querySelector('.tag');
    const dateEl = node.querySelector('.date');

    tagEl.className = `tag ${TAG_COLORS[tag]}`;
    tagEl.innerHTML = TAG_NAMES[tag];
    const stats = node.querySelector('.statistic');

    dateEl.innerText = date.toLocaleString('ru', DATE_OPTION);

    stats.children[0].innerHTML =
        `<img src="./public/Vector (3).png"> ${makeFriendlyNumbers(likesCount)}`;

    stats.children[1].innerHTML =
        `<img src="./public/Group.png"> ${makeFriendlyNumbers(commentsCount)}`;

}
